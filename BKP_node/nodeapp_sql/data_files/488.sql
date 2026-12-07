488

Tue Oct 12 2021 10:54:24 GMT+0100 (GMT+01:00)

 change permission to database mysql

UPDATE
  mysql.user
SET
  Host = '%'
WHERE
  Host = 'localhost'
  AND User = 'username';
UPDATE
  mysql.db
SET
  Host = '%'
WHERE
  Host = 'localhost'
  AND User = 'username';

