@echo off
REM Starts a local web server so the YouTube song and all features work.
cd /d "%~dp0"
echo Opening http://localhost:8000  (close this window to stop)
start "" http://localhost:8000
python -m http.server 8000
