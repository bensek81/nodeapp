673

Tue Oct 12 2021 10:54:42 GMT+0100 (GMT+01:00)

 create mysql user on all hosts

CREATE USER 'newuser' @ '%' IDENTIFIED BY 'user_password';
GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ '%';
SHOW GRANTS FOR 'newuser' @ '%';
FLUSH PRIVILEGES;

