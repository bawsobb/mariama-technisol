@echo off
cd /d "%~dp0"
echo Demarrage serveur backend Technisol...
node start-google-sheets.js
if errorlevel 1 (
    echo.
    echo [ERREUR] Le serveur backend a rencontre une erreur
    pause
)
pause
