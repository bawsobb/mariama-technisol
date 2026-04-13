@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
echo ========================================
echo   TECHNISOL - Arrêt des serveurs
echo ========================================
echo.

echo Arrêt des processus sur le port 3001 (backend)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3001" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    if !ERRORLEVEL! EQU 0 (
        echo ✓ Processus %%a arrêté
    )
)

echo Arrêt des processus sur le port 3000 (frontend)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    if !ERRORLEVEL! EQU 0 (
        echo ✓ Processus %%a arrêté
    )
)

timeout /t 1 /nobreak >nul
echo.
echo ✓ Tous les serveurs ont été arrêtés.
timeout /t 2 /nobreak >nul

