966

Tue Oct 12 2021 10:55:12 GMT+0100 (GMT+01:00)

 enable password in mysql root user in mysql 8

1.If you in skip - grant - tables mode in mysqld_safe: mysql >
UPDATE
  mysql.user
SET
  authentication_string = null
WHERE
  User = 'root';
mysql > FLUSH PRIVILEGES;
mysql > exit;
and then,
in terminal: $ mysql - u root in mysql: mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH caching_sha2_password BY 'yourpasswd';
2.Not in skip - grant - tables mode just in mysql: mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH caching_sha2_password BY 'yourpasswd';

