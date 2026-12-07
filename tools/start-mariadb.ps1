$exe = 'E:\BKP_node\tools\mariadb\bin\mariadbd.exe'
$ini = 'E:\BKP_node\tools\mariadb-data\my.ini'
$running = Get-Process -Name 'mariadbd' -ErrorAction SilentlyContinue
if ($running) {
    Write-Output "MariaDB is already running (PID: $($running.Id))."
} else {
    Start-Process -FilePath $exe -ArgumentList "--defaults-file=$ini" -WindowStyle Hidden
    Start-Sleep -Seconds 2
    & 'E:\BKP_node\tools\mariadb\bin\mariadb-admin.exe' -h 127.0.0.1 -u root -p123 ping
}
