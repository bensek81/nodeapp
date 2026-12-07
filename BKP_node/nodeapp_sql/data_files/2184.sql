2184

Tue Oct 12 2021 10:57:18 GMT+0100 (GMT+01:00)

 mysql grant all privileges on *.* to 'root'@' ' identified by

mysql > CREATE USER 'root' @ '%' IDENTIFIED BY 'PASSWORD';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'root' @ '%' WITH GRANT OPTION;
mysql > FLUSH PRIVILEGES;
mysql > GRANT ALL PRIVILEGES ON *.* TO 'root' @ '%' IDENTIFIED BY 'root' WITH GRANT OPTION;

