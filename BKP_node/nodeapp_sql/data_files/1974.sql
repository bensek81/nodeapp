1974

Tue Oct 12 2021 10:56:55 GMT+0100 (GMT+01:00)

 mysql change root mysql native password

UPDATE
  mysql.user
SET
  plugin = 'mysql_native_password',
  Password = PASSWORD('')
WHERE
  User = 'root';

