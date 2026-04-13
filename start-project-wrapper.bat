@echo off
REM Script wrapper pour capturer les erreurs et empêcher la fermeture silencieuse
setlocal

echo ========================================
echo   TECHNISOL - Lancement avec Debug
echo ========================================
echo.

REM Exécuter le script principal et capturer les erreurs
call "%~dp0start-project.bat"
set EXIT_CODE=%ERRORLEVEL%

if %EXIT_CODE% NEQ 0 (
    echo.
    echo ========================================
    echo   ERREUR DETECTEE
    echo ========================================
    echo.
    echo Le script s'est terminé avec le code d'erreur: %EXIT_CODE%
    echo.
    echo Vérifiez le fichier de log: start-project.log
    echo.
    pause
    exit /b %EXIT_CODE%
)

REM Si on arrive ici, le script s'est terminé normalement
echo.
echo ========================================
echo   Script terminé normalement
echo ========================================
echo.

