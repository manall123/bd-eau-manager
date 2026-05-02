import json
import os
import sqlite3
from datetime import datetime
from pathlib import Path

from .excel_importer import read_beneficiaries_xlsx


BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
DB_PATH = DATA_DIR / "bd_eau.sqlite3"
DEFAULT_EXCEL = Path(r"C:\Users\LENOVO\Downloads\BD_EAU.xlsx")


def connect():
    DATA_DIR.mkdir(exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def now():
    return datetime.utcnow().isoformat(timespec="seconds") + "Z"


def setup_database():
    with connect() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS beneficiaries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                source_no INTEGER,
                name_fr TEXT NOT NULL,
                name_ar TEXT NOT NULL,
                meter_no TEXT NOT NULL,
                phone_number TEXT NOT NULL DEFAULT '0000000000',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS readings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                beneficiary_id INTEGER NOT NULL REFERENCES beneficiaries(id) ON DELETE CASCADE,
                year INTEGER NOT NULL DEFAULT 2026,
                month INTEGER NOT NULL,
                previous_index REAL NOT NULL DEFAULT 0,
                current_index REAL NOT NULL,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                UNIQUE(beneficiary_id, year, month)
            );

            CREATE TABLE IF NOT EXISTS payments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                beneficiary_id INTEGER NOT NULL REFERENCES beneficiaries(id) ON DELETE CASCADE,
                reading_id INTEGER REFERENCES readings(id) ON DELETE SET NULL,
                year INTEGER NOT NULL DEFAULT 2026,
                month INTEGER NOT NULL,
                status TEXT NOT NULL DEFAULT 'unpaid',
                paid_at TEXT,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                UNIQUE(beneficiary_id, year, month)
            );

            CREATE TABLE IF NOT EXISTS routes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                points_json TEXT NOT NULL,
                distance_km REAL NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            """
        )
        conn.execute("INSERT OR IGNORE INTO settings(key, value) VALUES('pin', '0000')")
        conn.execute("INSERT OR IGNORE INTO settings(key, value) VALUES('theme', 'light')")
        conn.execute("INSERT OR IGNORE INTO settings(key, value) VALUES('language', 'fr')")
        count = conn.execute("SELECT COUNT(*) AS c FROM beneficiaries").fetchone()["c"]
        if count == 0 and DEFAULT_EXCEL.exists():
            for item in read_beneficiaries_xlsx(DEFAULT_EXCEL):
                conn.execute(
                    """
                    INSERT INTO beneficiaries(source_no, name_fr, name_ar, meter_no, phone_number, created_at, updated_at)
                    VALUES(?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        item["source_no"],
                        item["name_fr"],
                        item["name_ar"],
                        item["meter_no"],
                        item["phone_number"],
                        now(),
                        now(),
                    ),
                )
        conn.commit()


def rows_to_dicts(rows):
    return [dict(row) for row in rows]


def get_settings(conn):
    return {row["key"]: row["value"] for row in conn.execute("SELECT key, value FROM settings")}


def set_setting(conn, key, value):
    conn.execute(
        "INSERT INTO settings(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
        (key, str(value)),
    )


def consumption(previous_index, current_index):
    return (float(current_index) - float(previous_index)) * 5 + 10


def latest_current_index(conn, beneficiary_id, before_month=None):
    params = [beneficiary_id]
    clause = ""
    if before_month:
        clause = "AND month < ?"
        params.append(before_month)
    row = conn.execute(
        f"""
        SELECT current_index FROM readings
        WHERE beneficiary_id = ? AND year = 2026 {clause}
        ORDER BY month DESC, id DESC LIMIT 1
        """,
        params,
    ).fetchone()
    return float(row["current_index"]) if row else 0.0


def reading_payload(row):
    data = dict(row)
    data["consumption"] = consumption(data["previous_index"], data["current_index"])
    data["amount"] = data["consumption"]
    return data
