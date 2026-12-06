@echo off
cd /d "%~dp0"
echo Open http://127.0.0.1:18761 in your browser. Keep this window open.
where py >nul 2>nul
if errorlevel 1 goto python
py -3 -m http.server 18761 --bind 127.0.0.1
goto done
:python
python -m http.server 18761 --bind 127.0.0.1
:done
pause
