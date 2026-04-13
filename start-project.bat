@echo off
setlocal enabledelayedexpansion

REM Changer le codage de page
chcp 65001 >nul 2>&1

echo ========================================
echo   TECHNISOL - Installation et Demarrage
echo ========================================
echo.

REM Aller dans le répertoire du script
cd /d "%~dp0"
if errorlevel 1 (
    echo [ERREUR] Impossible de changer vers le repertoire du script
    pause
    exit /b 1
)

REM Vérifier si Node.js est installé
where node >nul 2>&1
if errorlevel 1 (
    echo [ATTENTION] Node.js n'est pas installe ou n'est pas dans le PATH.
    echo.
    echo Veuillez installer Node.js depuis https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Vérifier la version de Node.js
for /f "tokens=*" %%i in ('node --version 2^>nul') do set NODE_VERSION=%%i
if not defined NODE_VERSION (
    echo [ERREUR] Impossible de determiner la version de Node.js
    pause
    exit /b 1
)
echo [1/5] Node.js detecte : %NODE_VERSION%
echo.

REM Installer les dépendances du backend
echo [2/5] Installation des dependances du backend...
if not exist "backend-proxy-example" (
    echo [ERREUR] Le dossier backend-proxy-example n'existe pas !
    pause
    exit /b 1
)
cd backend-proxy-example
if errorlevel 1 (
    echo [ERREUR] Impossible d'acceder au dossier backend-proxy-example
    pause
    exit /b 1
)

REM Vérifier si googleapis est installé et fonctionnel
set NEED_INSTALL=1
if exist "node_modules\googleapis" (
    echo Verification de l'installation de googleapis...
    node -e "require('googleapis')" >nul 2>&1
    if errorlevel 1 (
        echo [ATTENTION] googleapis semble corrompu, reinstallation necessaire...
        set NEED_INSTALL=1
    ) else (
        echo OK googleapis est installe et fonctionnel
        set NEED_INSTALL=0
    )
) else (
    echo [ATTENTION] googleapis n'est pas installe, installation necessaire...
    set NEED_INSTALL=1
)

REM Installer les dépendances si nécessaire
if !NEED_INSTALL! EQU 1 (
    echo Installation complete des dependances du backend...
    call npm install
    if errorlevel 1 (
        echo [ERREUR] Echec de l'installation des dependances du backend
        cd ..
        pause
        exit /b 1
    )
    echo Verification finale de l'installation de googleapis...
    node -e "require('googleapis')" >nul 2>&1
    if errorlevel 1 (
        echo [ERREUR] googleapis n'a pas pu etre installe correctement
        echo Tentative de reinstallation forcee...
        call npm install googleapis --save --force
        if errorlevel 1 (
            echo [ERREUR] Echec de la reinstallation de googleapis
            cd ..
            pause
            exit /b 1
        )
        REM Vérifier à nouveau
        node -e "require('googleapis')" >nul 2>&1
        if errorlevel 1 (
            echo [ERREUR CRITIQUE] Impossible d'installer googleapis
            echo Veuillez verifier votre connexion Internet et reessayer
            cd ..
            pause
            exit /b 1
        )
    )
    echo OK googleapis installe avec succes
)

cd ..
echo OK Dependances du backend installees et verifiees
echo.

REM Revenir au répertoire racine
cd /d "%~dp0"
if errorlevel 1 (
    echo [ERREUR] Impossible de revenir au repertoire racine
    pause
    exit /b 1
)

REM Installer les dépendances du frontend si nécessaire
echo [3/5] Verification des dependances du frontend...
if not exist "node_modules" (
    echo Installation des dependances du frontend en cours...
    call npm install
    if errorlevel 1 (
        echo [ERREUR] Echec de l'installation des dependances du frontend
        pause
        exit /b 1
    )
    echo OK Dependances du frontend installees
) else (
    echo OK Dependances du frontend deja installees
)
echo.

REM Arrêter les processus existants sur les ports 3000 et 3001
echo [4/5] Nettoyage des processus existants...
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3001" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
timeout /t 2 /nobreak >nul
echo.

REM Vérifier que le fichier .env existe pour le backend
echo [5/5] Verification de la configuration...
if not exist "backend-proxy-example\.env" (
    echo [ATTENTION] Le fichier backend-proxy-example\.env n'existe pas.
    echo Les valeurs par defaut seront utilisees (configurees dans start-google-sheets.js)
    echo.
)

REM Lancer le serveur backend dans une nouvelle fenêtre
echo ========================================
echo   Demarrage du serveur backend...
echo ========================================
set BACKEND_SCRIPT=%~dp0backend-proxy-example\start-backend.bat
if exist "%BACKEND_SCRIPT%" (
    start "Technisol Backend (Port 3001)" "%BACKEND_SCRIPT%"
) else (
    echo [ERREUR] Le script start-backend.bat est introuvable
    pause
    exit /b 1
)
timeout /t 3 /nobreak >nul
echo OK Serveur backend demarre sur http://localhost:3001
echo.

REM Lancer le serveur frontend
echo ========================================
echo   Demarrage du serveur frontend...
echo ========================================
echo OK Serveur frontend demarre sur http://localhost:3000
echo.
echo ========================================
echo   OK Application Technisol demarree !
echo ========================================
echo.
echo - Backend:  http://localhost:3001
echo - Frontend: http://localhost:3000
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur frontend.
echo (Fermez la fenetre du backend pour arreter le serveur backend)
echo.

REM Lancer le serveur frontend (bloquant)
call npm run dev

endlocal
