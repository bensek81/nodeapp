2119

Tue Oct 12 2021 10:57:12 GMT+0100 (GMT+01:00)

 mysql error 1251

mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'your_new_password';
mysql > FLUSH PRIVILEGES;
mysql > quit

