2414

Tue Oct 12 2021 10:57:40 GMT+0100 (GMT+01:00)

 mysql show grants for database

SELECT
  *
FROM
  mysql.user;
SELECT
  *
FROM
  information_schema.user_privileges;
SELECT
  CONCAT('SHOW GRANTS FOR ''', user, '''@''', host, ''';')
FROM
  mysql.user;
SHOW GRANTS FOR 'my_user' @ 'localhost';

