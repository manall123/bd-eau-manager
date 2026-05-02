# BD EAU Manager

Professional Python water-management application with:

- PIN security screen (`0000` by default)
- Persistent SQLite database
- Excel import from `C:\Users\LENOVO\Downloads\BD_EAU.xlsx`
- Beneficiaries CRUD with editable phone numbers
- 2026 index readings, payment receipts, PDF export and WhatsApp handoff
- Dashboard, reports, payments, routes map, settings, dark mode, French/Arabic UI

## Run

Install dependencies first:

```powershell
python -m pip install -r requirements.txt
```

Then run:

```powershell
python server.py
```

Then open on this computer:

```text
http://127.0.0.1:8765
```

If you want to force local-only mode:

```powershell
$env:BD_EAU_HOST='127.0.0.1'; python server.py
```

On Windows, you can also double-click:

```text
run_vscode_app.bat
```

## Run with VS Code

1. Open VS Code.
2. Extract the ZIP.
3. Open the extracted `BD_EAU_Manager` folder.
4. Install the Microsoft Python extension if VS Code asks for it.
5. Select a Python interpreter if VS Code asks.
6. Open the Run and Debug panel.
7. Select `BD EAU Manager`.
8. Press `F5`.

The app will run on:

```text
http://127.0.0.1:8765
```

## Open from anywhere

To open the app from anywhere, deploy this Python project to an Internet hosting service that supports Python web apps.

The project is ready for that:

- `Procfile` starts the web server with `python server.py`
- `runtime.txt` requests Python `3.12.13`
- `requirements.txt` installs the Python dependency
- the server uses the hosting provider's `PORT` environment variable automatically

After deployment, the hosting service will give you a public URL, for example:

```text
https://your-app-name.example.com
```

Use that public URL to open the app from any phone or computer.
