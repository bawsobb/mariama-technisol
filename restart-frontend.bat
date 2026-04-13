@echo off
echo Arret du frontend...
taskkill /F /FI "WINDOWTITLE eq *Vite*" >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
timeout /t 2 /nobreak >nul
echo Demarrage du frontend...
cd /d "%~dp0"
start "Technisol Frontend (Port 3000)" cmd /k "npm run dev"
echo Frontend redemarre sur http://localhost:3000
echo.
echo IMPORTANT: Assurez-vous que le backend est deja demarre sur http://localhost:3001
echo.

