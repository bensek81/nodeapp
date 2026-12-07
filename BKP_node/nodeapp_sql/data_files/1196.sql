1196

Tue Oct 12 2021 10:55:35 GMT+0100 (GMT+01:00)

 how to access to mysql without root

mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY '';
mysql > FLUSH PRIVILEGES;

