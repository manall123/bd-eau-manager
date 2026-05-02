import json
import mimetypes
import os
import socket
from io import BytesIO
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from .database import (
    BASE_DIR,
    connect,
    consumption,
    get_settings,
    latest_current_index,
    now,
    reading_payload,
    rows_to_dicts,
    set_setting,
    setup_database,
)


PUBLIC_DIR = BASE_DIR / "public"


class AppHandler(SimpleHTTPRequestHandler):
    server_version = "BDEau/1.0"

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_get(parsed)
            return
        if parsed.path == "/":
            self.serve_file(PUBLIC_DIR / "index.html")
            return
        target = (PUBLIC_DIR / parsed.path.lstrip("/")).resolve()
        if not str(target).startswith(str(PUBLIC_DIR.resolve())) or not target.exists():
            self.send_error(404)
            return
        self.serve_file(target)

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_post(parsed)
            return
        self.send_error(404)

    def do_PUT(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_put(parsed)
            return
        self.send_error(404)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_delete(parsed)
            return
        self.send_error(404)

    def serve_file(self, path):
        ctype = mimetypes.guess_type(str(path))[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.end_headers()
        with open(path, "rb") as fh:
            self.wfile.write(fh.read())

    def read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if not length:
            return {}
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_api_get(self, parsed):
        query = parse_qs(parsed.query)
        with connect() as conn:
            if parsed.path == "/api/settings":
                self.send_json(get_settings(conn))
            elif parsed.path == "/api/beneficiaries":
                text = (query.get("q", [""])[0] or "").strip()
                field = (query.get("field", ["all"])[0] or "all").strip()
                where = ""
                params = []
                if text:
                    like = f"%{text}%"
                    if field in {"name_fr", "name_ar", "meter_no", "phone_number"}:
                        where = f"WHERE {field} LIKE ?"
                        params = [like]
                    else:
                        where = "WHERE name_fr LIKE ? OR name_ar LIKE ? OR meter_no LIKE ? OR phone_number LIKE ?"
                        params = [like, like, like, like]
                rows = conn.execute(
                    f"SELECT * FROM beneficiaries {where} ORDER BY source_no, id", params
                ).fetchall()
                self.send_json(rows_to_dicts(rows))
            elif parsed.path == "/api/dashboard":
                total = conn.execute("SELECT COUNT(*) c FROM beneficiaries").fetchone()["c"]
                total_cons = conn.execute(
                    "SELECT COALESCE(SUM((current_index - previous_index) * 5 + 10), 0) c FROM readings"
                ).fetchone()["c"]
                delays = conn.execute(
                    """
                    SELECT COUNT(*) c FROM payments
                    WHERE status = 'unpaid' AND month < CAST(strftime('%m','now') AS INTEGER)
                    """
                ).fetchone()["c"]
                anomalies = conn.execute(
                    """
                    SELECT COUNT(*) c FROM readings
                    WHERE ((current_index - previous_index) * 5 + 10) < 0
                       OR ((current_index - previous_index) * 5 + 10) > 1000
                    """
                ).fetchone()["c"]
                self.send_json({"totalBeneficiaries": total, "totalConsumption": total_cons, "delays": delays, "anomalies": anomalies})
            elif parsed.path == "/api/dashboard/delays":
                rows = conn.execute(
                    """
                    SELECT b.*, p.month, p.year FROM payments p
                    JOIN beneficiaries b ON b.id = p.beneficiary_id
                    WHERE p.status = 'unpaid'
                    ORDER BY p.year, p.month
                    """
                ).fetchall()
                self.send_json(rows_to_dicts(rows))
            elif parsed.path == "/api/dashboard/anomalies":
                rows = conn.execute(
                    """
                    SELECT b.name_fr, b.name_ar, b.meter_no, r.*, ((r.current_index-r.previous_index)*5+10) consumption
                    FROM readings r JOIN beneficiaries b ON b.id = r.beneficiary_id
                    WHERE consumption < 0 OR consumption > 1000
                    ORDER BY r.updated_at DESC
                    """
                ).fetchall()
                self.send_json(rows_to_dicts(rows))
            elif parsed.path == "/api/readings":
                beneficiary_id = int(query.get("beneficiary_id", [0])[0])
                month = int(query.get("month", [1])[0])
                previous = latest_current_index(conn, beneficiary_id, month)
                rows = conn.execute(
                    """
                    SELECT r.*, b.name_fr, b.name_ar, b.meter_no, b.phone_number
                    FROM readings r JOIN beneficiaries b ON b.id = r.beneficiary_id
                    WHERE r.beneficiary_id = ?
                    ORDER BY r.year DESC, r.month DESC, r.id DESC
                    """,
                    (beneficiary_id,),
                ).fetchall()
                history = [reading_payload(row) for row in rows]
                self.send_json({"previous_index": previous, "history": history})
            elif parsed.path == "/api/payments":
                beneficiary_id = int(query.get("beneficiary_id", [0])[0])
                rows = conn.execute(
                    """
                    SELECT p.*, r.previous_index, r.current_index,
                    COALESCE((r.current_index-r.previous_index)*5+10, 0) amount
                    FROM payments p LEFT JOIN readings r ON r.id = p.reading_id
                    WHERE p.beneficiary_id = ? AND p.year = 2026
                    ORDER BY p.month
                    """,
                    (beneficiary_id,),
                ).fetchall()
                existing = {row["month"]: dict(row) for row in rows}
                months = []
                for month in range(1, 13):
                    months.append(existing.get(month, {"month": month, "year": 2026, "status": "unpaid", "amount": 0}))
                self.send_json(months)
            elif parsed.path == "/api/routes":
                rows = conn.execute("SELECT * FROM routes ORDER BY updated_at DESC").fetchall()
                payload = []
                for row in rows:
                    item = dict(row)
                    item["points"] = json.loads(item.pop("points_json"))
                    payload.append(item)
                self.send_json(payload)
            else:
                self.send_error(404)

    def handle_api_post(self, parsed):
        data = self.read_json()
        with connect() as conn:
            if parsed.path == "/api/auth":
                pin = get_settings(conn).get("pin", "0000")
                self.send_json({"ok": str(data.get("pin", "")) == pin})
            elif parsed.path == "/api/beneficiaries":
                stamp = now()
                cur = conn.execute(
                    """
                    INSERT INTO beneficiaries(source_no, name_fr, name_ar, meter_no, phone_number, created_at, updated_at)
                    VALUES(?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        data.get("source_no") or None,
                        data["name_fr"],
                        data["name_ar"],
                        data["meter_no"],
                        data.get("phone_number") or "0000000000",
                        stamp,
                        stamp,
                    ),
                )
                conn.commit()
                row = conn.execute("SELECT * FROM beneficiaries WHERE id=?", (cur.lastrowid,)).fetchone()
                self.send_json(dict(row), 201)
            elif parsed.path == "/api/readings":
                beneficiary_id = int(data["beneficiary_id"])
                month = int(data["month"])
                current = float(data["current_index"])
                previous = latest_current_index(conn, beneficiary_id, month)
                stamp = now()
                cur = conn.execute(
                    """
                    INSERT INTO readings(beneficiary_id, year, month, previous_index, current_index, created_at, updated_at)
                    VALUES(?, 2026, ?, ?, ?, ?, ?)
                    ON CONFLICT(beneficiary_id, year, month) DO UPDATE SET
                        previous_index=excluded.previous_index,
                        current_index=excluded.current_index,
                        updated_at=excluded.updated_at
                    """,
                    (beneficiary_id, month, previous, current, stamp, stamp),
                )
                row = conn.execute(
                    "SELECT id FROM readings WHERE beneficiary_id=? AND year=2026 AND month=?",
                    (beneficiary_id, month),
                ).fetchone()
                conn.execute(
                    """
                    INSERT INTO payments(beneficiary_id, reading_id, year, month, status, created_at, updated_at)
                    VALUES(?, ?, 2026, ?, 'unpaid', ?, ?)
                    ON CONFLICT(beneficiary_id, year, month) DO UPDATE SET reading_id=excluded.reading_id, updated_at=excluded.updated_at
                    """,
                    (beneficiary_id, row["id"], month, stamp, stamp),
                )
                conn.commit()
                self.send_json({"ok": True, "previous_index": previous, "current_index": current, "consumption": consumption(previous, current), "amount": consumption(previous, current)})
            elif parsed.path == "/api/payments/mark-paid":
                beneficiary_id = int(data["beneficiary_id"])
                month = int(data["month"])
                stamp = now()
                reading = conn.execute(
                    "SELECT id FROM readings WHERE beneficiary_id=? AND year=2026 AND month=?",
                    (beneficiary_id, month),
                ).fetchone()
                conn.execute(
                    """
                    INSERT INTO payments(beneficiary_id, reading_id, year, month, status, paid_at, created_at, updated_at)
                    VALUES(?, ?, 2026, ?, 'paid', ?, ?, ?)
                    ON CONFLICT(beneficiary_id, year, month) DO UPDATE SET
                        status='paid', paid_at=excluded.paid_at, reading_id=excluded.reading_id, updated_at=excluded.updated_at
                    """,
                    (beneficiary_id, reading["id"] if reading else None, month, stamp, stamp, stamp),
                )
                conn.commit()
                self.send_json({"ok": True, "paid_at": stamp})
            elif parsed.path == "/api/settings":
                for key in ("theme", "language", "pin"):
                    if key in data:
                        set_setting(conn, key, data[key])
                conn.commit()
                self.send_json(get_settings(conn))
            elif parsed.path == "/api/routes":
                stamp = now()
                points = data.get("points") or []
                cur = conn.execute(
                    "INSERT INTO routes(name, points_json, distance_km, created_at, updated_at) VALUES(?, ?, ?, ?, ?)",
                    (data.get("name") or "Route", json.dumps(points), float(data.get("distance_km") or 0), stamp, stamp),
                )
                conn.commit()
                row = conn.execute("SELECT * FROM routes WHERE id=?", (cur.lastrowid,)).fetchone()
                item = dict(row)
                item["points"] = json.loads(item.pop("points_json"))
                self.send_json(item, 201)
            elif parsed.path == "/api/document/pdf":
                self.send_pdf(data)
            else:
                self.send_error(404)

    def send_pdf(self, data):
        from reportlab.lib import colors
        from reportlab.lib.pagesizes import A4
        from reportlab.lib.styles import getSampleStyleSheet
        from reportlab.lib.units import mm
        from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

        buffer = BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=18 * mm, bottomMargin=18 * mm)
        styles = getSampleStyleSheet()
        title = "Recu de paiement" if data.get("type") == "receipt" else "Releve de consommation"
        beneficiary = data.get("beneficiary") or {}
        rows = [
            ["Beneficiaire", beneficiary.get("name_fr", "")],
            ["Nom arabe", beneficiary.get("name_ar", "")],
            ["Compteur", beneficiary.get("meter_no", "")],
            ["Telephone", beneficiary.get("phone_number", "")],
            ["Mois", f"{data.get('month_label', '')} 2026"],
            ["Index precedent", str(data.get("previous_index", ""))],
            ["Index actuel", str(data.get("current_index", ""))],
            ["Consommation", str(data.get("consumption", ""))],
            ["Montant", str(data.get("amount", ""))],
        ]
        table = Table(rows, colWidths=[48 * mm, 105 * mm])
        table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#EAF8FC")),
            ("TEXTCOLOR", (0, 0), (-1, -1), colors.HexColor("#102532")),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#C9E4EF")),
            ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("ROWBACKGROUNDS", (0, 0), (-1, -1), [colors.white, colors.HexColor("#F8FCFE")]),
            ("PADDING", (0, 0), (-1, -1), 10),
        ]))
        story = [
            Paragraph(title, styles["Title"]),
            Spacer(1, 8 * mm),
            table,
            Spacer(1, 8 * mm),
            Paragraph("Montant de la consommation affiche uniquement selon la regle: (Index actuel - Index precedent) * 5 + 10.", styles["BodyText"]),
        ]
        doc.build(story)
        body = buffer.getvalue()
        self.send_response(200)
        self.send_header("Content-Type", "application/pdf")
        self.send_header("Content-Disposition", f"attachment; filename={data.get('type', 'document')}.pdf")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_api_put(self, parsed):
        data = self.read_json()
        with connect() as conn:
            if parsed.path.startswith("/api/beneficiaries/"):
                beneficiary_id = int(parsed.path.rsplit("/", 1)[1])
                conn.execute(
                    """
                    UPDATE beneficiaries
                    SET source_no=?, name_fr=?, name_ar=?, meter_no=?, phone_number=?, updated_at=?
                    WHERE id=?
                    """,
                    (
                        data.get("source_no") or None,
                        data["name_fr"],
                        data["name_ar"],
                        data["meter_no"],
                        data.get("phone_number") or "0000000000",
                        now(),
                        beneficiary_id,
                    ),
                )
                conn.commit()
                row = conn.execute("SELECT * FROM beneficiaries WHERE id=?", (beneficiary_id,)).fetchone()
                self.send_json(dict(row))
            else:
                self.send_error(404)

    def handle_api_delete(self, parsed):
        with connect() as conn:
            if parsed.path.startswith("/api/beneficiaries/"):
                beneficiary_id = int(parsed.path.rsplit("/", 1)[1])
                conn.execute("DELETE FROM beneficiaries WHERE id=?", (beneficiary_id,))
                conn.commit()
                self.send_json({"ok": True})
            elif parsed.path.startswith("/api/routes/"):
                route_id = int(parsed.path.rsplit("/", 1)[1])
                conn.execute("DELETE FROM routes WHERE id=?", (route_id,))
                conn.commit()
                self.send_json({"ok": True})
            else:
                self.send_error(404)


def main():
    setup_database()
    host = os.environ.get("BD_EAU_HOST", "0.0.0.0")
    port = int(os.environ.get("PORT") or os.environ.get("BD_EAU_PORT", "8765"))
    server = ThreadingHTTPServer((host, port), AppHandler)
    print(f"BD EAU Manager running at http://127.0.0.1:{port}")
    if host in {"0.0.0.0", ""}:
        try:
            local_ip = socket.gethostbyname(socket.gethostname())
            print(f"Network access: http://{local_ip}:{port}")
        except OSError:
            print("Network access enabled. Use this computer's local IP address with the same port.")
    server.serve_forever()
