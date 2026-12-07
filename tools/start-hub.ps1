$hubDir = 'E:\BKP_node\BKP_node\angular-hub'
$mariadbRunning = Get-Process -Name 'mariadbd' -ErrorAction SilentlyContinue

Write-Host "=== Demarrage du Portail Angular Hub ===" -ForegroundColor Cyan
if (-not $mariadbRunning) {
    Write-Host "[Info] MariaDB n'est pas demarre. Pour connecter les apps Express a MySQL/MariaDB, lancez :" -ForegroundColor Yellow
    Write-Host "       powershell -ExecutionPolicy Bypass -File E:\BKP_node\tools\start-mariadb.ps1" -ForegroundColor Yellow
} else {
    Write-Host "[OK] MariaDB est actif (PID: $($mariadbRunning.Id))." -ForegroundColor Green
}

Write-Host "Demarrage d'Angular Hub sur http://localhost:4200 ..." -ForegroundColor Cyan
Set-Location $hubDir
npm start -- --open
