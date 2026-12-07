2042

Tue Oct 12 2021 10:57:03 GMT+0100 (GMT+01:00)

 mysql create user with remote access

CREATE USER 'myuser' @ '%' IDENTIFIED BY 'mypass';
GRANT ALL PRIVILEGES ON *.* TO 'myuser' @ '%';
flush privileges;

