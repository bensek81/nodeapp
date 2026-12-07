2131

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql failed to login as root@localhost

UPDATE
  mysql.user
SET
  plugin = 'mysql_native_password'
WHERE
  user = 'root'
  AND plugin = 'unix_socket';
FLUSH PRIVILEGES;

