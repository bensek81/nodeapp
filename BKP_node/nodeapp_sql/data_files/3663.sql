3663

Tue Oct 12 2021 10:59:48 GMT+0100 (GMT+01:00)

 show all users in mysql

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

