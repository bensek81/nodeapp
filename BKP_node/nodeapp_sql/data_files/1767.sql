1767

Tue Oct 12 2021 10:56:34 GMT+0100 (GMT+01:00)

 list mysql users

select
  *
from
  mysql.user;
#
or for less data
select
  user,
  host
from
  mysql.user;
/ / To show all data use following query
select
  *
from
  mysql.user;
/ / To show user
and host use following query
select
  User,
  Host
from
  mysql.user;
SELECT
  User
FROM
  mysql.user;
mysql >
select
  host,
  user,
  password
from
  mysql.user;
# display all user data
select
  *
from
  mysql.user;
# display username
and host
select
  user,
  host
from
  mysql.user;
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

