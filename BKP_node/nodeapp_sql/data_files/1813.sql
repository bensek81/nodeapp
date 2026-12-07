1813

Tue Oct 12 2021 10:56:39 GMT+0100 (GMT+01:00)

 mariadb mysql root access denied

UPDATE
  mysql.user
SET
  plugin = 'mysql_native_password'
WHERE
  user = 'root'
  AND plugin = 'unix_socket';
FLUSH PRIVILEGES;

