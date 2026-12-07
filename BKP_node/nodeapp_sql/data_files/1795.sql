1795

Tue Oct 12 2021 10:56:37 GMT+0100 (GMT+01:00)

 mariadb.service failed with result 'exit-code'

cd / var / lib / mysql ls rm - r * mysql_install_db --user=mysql --basedir=/usr --datadir=/var/lib/mysql systemctl start mysqld systemctl start mysql.service systemctl start mariadb mysql

