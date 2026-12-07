2508

Tue Oct 12 2021 10:57:49 GMT+0100 (GMT+01:00)

 mysql user access to database

GRANT ALL PRIVILEGES ON dbTest.* To 'user' @ 'hostname' IDENTIFIED BY 'password';
mysql > GRANT ALL PRIVILEGES ON database_name.* TO 'username' @ 'localhost';
CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';

