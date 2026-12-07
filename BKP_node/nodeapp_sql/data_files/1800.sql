1800

Tue Oct 12 2021 10:56:38 GMT+0100 (GMT+01:00)

 mariadb alter user host

UPDATE
  mysql.user
SET
  Host = '%'
WHERE
  Host = 'localhost'
  AND User = 'username';
FLUSH PRIVILEGES;

