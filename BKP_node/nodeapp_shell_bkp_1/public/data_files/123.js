123

Mon Oct 11 2021 22:00:07 GMT+0000 (temps universel coordonné)

 Error: That port is already in use.

sudo lsof - t - i tcp: 8000 | xargs kill - 9
netstat - ano | findstr 8080
# list the running ports $ netstat - ltnp # kill specific port in my
case for django 8000. kill using PID $ kill - 9 31434
taskkill - f / pid 18932
Kill port django
kill - 9 $(lsof - i TCP: 8000 | grep LISTEN | awk '{print $2}')

