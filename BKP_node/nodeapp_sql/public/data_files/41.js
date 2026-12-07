41

Tue Oct 12 2021 09:53:37 GMT+0000 (temps universel coordonné)

 Can't connect to local MySQL server through socket '/tmp/mysql.sock'

sudo chown - R _mysql: mysql / usr / local /
    var / mysql sudo mysql.server start
# Start your mysql server / etc / init.d / mysql start
Try to start the MySQL server: mysql.server start
# this saved my ass # first you must perform a graceful shutdown of the server from the command line rather than powering off the server shutdown - h now # an additional method
for getting it back up again when you run into this problem is to move mysql.sock # to centos mv /
    var / lib / mysql / mysql.sock /
    var / lib / mysql / mysql.sock.bak # to ubuntu mv /
    var / run / mysqld / mysqld.sock /
    var / run / mysqld / mysqld.sock.bak # restart mysql service mysqld start
ln - s / private /
    var / mysql / mysql.sock / tmp / mysql.sock
sudo / usr / local / mysql / support - files / mysql.server start

