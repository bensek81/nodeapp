2182

Tue Oct 12 2021 10:57:18 GMT+0100 (GMT+01:00)

 mysql gran

CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ 'localhost';
FLUSH PRIVILEGES;
GRANT ALL PRIVILEGES ON database_name.* TO 'username' @ 'localhost';

