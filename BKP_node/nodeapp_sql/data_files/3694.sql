3694

Tue Oct 12 2021 10:59:51 GMT+0100 (GMT+01:00)

 show users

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
mysql >
select
  host,
  user,
  password
from
  mysql.user;
mysql >
select
  *
from
  mysql.user;
SELECT
  User,
  Host
FROM
  mysql.user;
DROP USER 'testuser' @ 'localhost';

