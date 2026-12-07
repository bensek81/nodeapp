82

Tue Oct 12 2021 09:53:41 GMT+0000 (temps universel coordonné)

 ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/var/run/mysqld/mysqld.sock' (2)

sudo chown - R _mysql: mysql / usr / local /
    var / mysql sudo mysql.server start
# Remove mysql sudo apt - get remove--purge mysql\ * #update repositories sudo apt update # Reinstall it sudo apt install mysql - server mysql - client # Test
if it runs sudo mysql # You can install also thes pachages.Optionnaly sudo apt install php #mesabo youbeyou >
    ln - s /
    var / lib / mysql / mysql.sock / tmp / mysql.sock > > service mysql start or service mysql start
# this saved my ass # first you must perform a graceful shutdown of the server from the command line rather than powering off the server shutdown - h now # an additional method
for getting it back up again when you run into this problem is to move mysql.sock # to centos mv /
    var / lib / mysql / mysql.sock /
    var / lib / mysql / mysql.sock.bak # to ubuntu mv /
    var / run / mysqld / mysqld.sock /
    var / run / mysqld / mysqld.sock.bak # restart mysql service mysqld start
sudo apt - get install mysql - server
mysql - h 127.0 .0 .1 - P 3306 - u root - p < database >

