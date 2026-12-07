83

Tue Oct 12 2021 09:53:41 GMT+0000 (temps universel coordonné)

 ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/var/run/mysqld/mysqld.sock' (2) ubuntu

sudo chown - R _mysql: mysql / usr / local /
    var / mysql sudo mysql.server start
# Start your mysql server / etc / init.d / mysql start
# Remove mysql sudo apt - get remove--purge mysql\ * #update repositories sudo apt update # Reinstall it sudo apt install mysql - server mysql - client # Test
if it runs sudo mysql # You can install also thes pachages.Optionnaly sudo apt install php #mesabo youbeyou >
    ln - s /
    var / lib / mysql / mysql.sock / tmp / mysql.sock > > service mysql start or service mysql start
# If you 're usinng wsl sudo /etc/init.d/mysql start #else sudo apt-get remove --purge mysql* sudo apt-get autoremove sudo apt-get autoclean sudo apt-get install mysql-server mysql-client
sudo apt - get remove--purge mysql * sudo apt - get autoremove sudo apt - get autoclean sudo apt - get install mysql - server mysql - client

