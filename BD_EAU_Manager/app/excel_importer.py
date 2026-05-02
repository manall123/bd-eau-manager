import re
import zipfile
from html import unescape
from xml.etree import ElementTree as ET


NS = {"x": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def _cell_column(ref):
    match = re.match(r"([A-Z]+)", ref or "")
    if not match:
        return 0
    value = 0
    for char in match.group(1):
        value = value * 26 + ord(char) - 64
    return value - 1


def _shared_strings(zf):
    try:
        raw = zf.read("xl/sharedStrings.xml")
    except KeyError:
        return []
    root = ET.fromstring(raw)
    values = []
    for si in root.findall("x:si", NS):
        parts = []
        for text in si.findall(".//x:t", NS):
            parts.append(text.text or "")
        values.append(unescape("".join(parts)))
    return values


def read_beneficiaries_xlsx(path):
    with zipfile.ZipFile(path) as zf:
        strings = _shared_strings(zf)
        sheet = ET.fromstring(zf.read("xl/worksheets/sheet1.xml"))

    rows = []
    for row in sheet.findall(".//x:sheetData/x:row", NS):
        values = []
        for cell in row.findall("x:c", NS):
            index = _cell_column(cell.attrib.get("r", ""))
            while len(values) <= index:
                values.append("")
            node = cell.find("x:v", NS)
            value = node.text if node is not None else ""
            if cell.attrib.get("t") == "s" and value != "":
                value = strings[int(value)]
            values[index] = str(value).strip()
        if any(values):
            rows.append(values)

    if not rows:
        return []

    header = [h.lower() for h in rows[0]]
    records = []
    for raw in rows[1:]:
        number = raw[0] if len(raw) > 0 else ""
        name_ar = raw[1] if len(raw) > 1 else ""
        name_fr = raw[2] if len(raw) > 2 else ""
        if not name_ar and not name_fr:
            continue
        try:
            number_value = int(float(number))
        except ValueError:
            number_value = len(records) + 1
        records.append(
            {
                "source_no": number_value,
                "name_ar": name_ar,
                "name_fr": name_fr,
                "meter_no": f"CTR-{number_value:04d}",
                "phone_number": "0000000000",
            }
        )
    return records
