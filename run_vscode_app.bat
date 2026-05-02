@echo off
cd /d "%~dp0"

where python >nul 2>nul
if errorlevel 1 (
  echo Python is not installed or not available in PATH.
  echo Install Python from https://www.python.org/downloads/ and check "Add Python to PATH".
  pause
  exit /b 1
)

python -m pip install -r requirements.txt
python server.py
pause
