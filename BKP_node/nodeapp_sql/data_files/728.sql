728

Tue Oct 12 2021 10:54:48 GMT+0100 (GMT+01:00)

 create user mysql debian 10

mysql - u root - p --enter password-- CREATE USER 'user'@'localhost' IDENTIFIED BY 'password'; CREATE DATABASE `myDB`; GRANT ALL PRIVILEGES ON myDB . * TO 'user'@'localhost'; FLUSH PRIVILEGES;

