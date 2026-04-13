# Script PowerShell pour démarrer le serveur proxy Google Sheets

Write-Host "🔄 Arrêt des processus sur le port 3001..." -ForegroundColor Yellow

# Arrêter les processus existants
$processes = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
if ($processes) {
    foreach ($procId in $processes) {
        try {
            Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
            Write-Host "✅ Processus $procId arrêté" -ForegroundColor Green
        } catch {
            Write-Host "⚠️  Impossible d'arrêter le processus $procId" -ForegroundColor Yellow
        }
    }
    Start-Sleep -Seconds 1
}

Write-Host "🚀 Démarrage du serveur proxy..." -ForegroundColor Cyan
Write-Host ""

# Démarrer le serveur
node start-google-sheets.js

