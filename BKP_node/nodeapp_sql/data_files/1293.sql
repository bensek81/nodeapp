1293

Tue Oct 12 2021 10:55:45 GMT+0100 (GMT+01:00)

 how to create new database user

GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ 'localhost';
CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';

