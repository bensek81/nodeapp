2041

Tue Oct 12 2021 10:57:03 GMT+0100 (GMT+01:00)

 mysql create user with mysql native password

CREATE USER 'user' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'user' @ 'localhost';
FLUSH PRIVILEGES;

