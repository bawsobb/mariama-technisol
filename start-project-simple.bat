@echo off
setlocal enabledelayedexpansion

echo ========================================
echo   TECHNISOL - Installation et Demarrage
echo ========================================
echo.

cd /d "%~dp0"
if errorlevel 1 (
    echo [ERREUR] Impossible de changer de repertoire
    pause
    exit /b 1
)

REM Verifier Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Node.js n'est pas installe
    echo Installez Node.js depuis https://nodejs.org/
    pause
    exit /b 1
)

echo [1/6] Node.js detecte
echo.

REM Backend dependencies
echo [2/6] Installation dependances backend...
if not exist "backend-proxy-example" (
    echo [ERREUR] Dossier backend-proxy-example introuvable
    pause
    exit /b 1
)

cd backend-proxy-example
if not exist "node_modules\googleapis" (
    call npm install
    if errorlevel 1 (
        echo [ERREUR] Echec installation backend
        cd ..
        pause
        exit /b 1
    )
) else (
    node -e "require('googleapis')" >nul 2>&1
    if errorlevel 1 (
        call npm install googleapis --save --force
    )
)
cd ..
echo OK Backend pret
echo.

REM Frontend dependencies
echo [3/6] Verification dependances frontend...
cd /d "%~dp0"
if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo [ERREUR] Echec installation frontend
        pause
        exit /b 1
    )
)
echo OK Frontend pret
echo.

REM Nettoyage processus
echo [4/6] Nettoyage processus...
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3001" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3000" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
timeout /t 2 /nobreak >nul
echo.

REM Configuration .env.local
echo [5/6] Verification configuration...
if not exist ".env.local" (
    echo VITE_API_URL=http://localhost:3001 > .env.local
    echo VITE_DATA_SOURCE_TYPE=google-sheets >> .env.local
    echo OK Fichier .env.local cree
) else (
    echo OK Fichier .env.local existe
)
echo.

REM Demarrer backend
echo [6/6] Demarrage backend...
set BACKEND_SCRIPT=%~dp0backend-proxy-example\start-backend.bat
if exist "%BACKEND_SCRIPT%" (
    start "Technisol Backend" "%BACKEND_SCRIPT%"
) else (
    echo [ERREUR] Script backend introuvable
    pause
    exit /b 1
)

REM Attendre backend
echo Attente backend...
set BACKEND_READY=0
for /L %%i in (1,1,30) do (
    timeout /t 2 /nobreak >nul
    netstat -aon 2>nul | findstr ":3001" | findstr "LISTENING" >nul 2>&1
    if !ERRORLEVEL! EQU 0 (
        timeout /t 2 /nobreak >nul
        set BACKEND_READY=1
        goto :backend_ready
    )
)

:backend_ready
if !BACKEND_READY! EQU 0 (
    echo [ERREUR] Backend n'a pas demarre
    pause
    exit /b 1
)

echo OK Backend pret sur http://localhost:3001
echo.

REM Demarrer frontend
echo ========================================
echo   Demarrage frontend...
echo ========================================
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Appuyez sur Ctrl+C pour arreter
echo.
call npm run dev

endlocal
