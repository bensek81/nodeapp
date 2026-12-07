79

Tue Oct 12 2021 09:53:40 GMT+0000 (temps universel coordonné)

 ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/tmp/mysql.sock' (2)

sudo chown - R _mysql: mysql / usr / local /
    var / mysql sudo mysql.server start
Try to start the MySQL server: mysql.server start
# Remove mysql sudo apt - get remove--purge mysql\ * #update repositories sudo apt update # Reinstall it sudo apt install mysql - server mysql - client # Test
if it runs sudo mysql # You can install also thes pachages.Optionnaly sudo apt install php #mesabo youbeyou
For mac: The mysql server is not running.brew services mysql start
$ mysql.server start
sudo chown - R _mysql: mysql / usr / local /
    var / mysql sudo mysql.server start

