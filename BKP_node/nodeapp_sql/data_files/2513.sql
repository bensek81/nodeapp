2513

Tue Oct 12 2021 10:57:50 GMT+0100 (GMT+01:00)

 mysql users and privileges list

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

