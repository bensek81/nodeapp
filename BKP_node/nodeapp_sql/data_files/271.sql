271

Tue Oct 12 2021 10:54:00 GMT+0100 (GMT+01:00)

 access denied for user 'root'@'localhost' mariadb

UPDATE
  mysql.user
SET
  plugin = 'mysql_native_password'
WHERE
  user = 'root'
  AND plugin = 'unix_socket';
FLUSH PRIVILEGES;
UPDATE
  mysql.user
SET
  plugin = 'mysql_native_password'
WHERE
  user = 'root'
  AND plugin = 'unix_socket';
FLUSH PRIVILEGES;
SELECT
  user,
  authentication_string,
  plugin,
  host
FROM
  mysql.user;
ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'Current-Root-Password';
FLUSH PRIVILEGES;

