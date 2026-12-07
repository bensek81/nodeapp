1428

Tue Oct 12 2021 10:55:59 GMT+0100 (GMT+01:00)

 how to login to mysql as normal user in ubuntu

CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON database_name.* TO 'newuser' @ 'localhost';
mysql - u newuser - p

