2425

Tue Oct 12 2021 10:57:41 GMT+0100 (GMT+01:00)

 mysql show users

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
SELECT
  User,
  Host,
  Password,
  password_expired
FROM
  mysql.user;
SELECT
  *
FROM
  mysql.user;
# #
OR
SELECT
  user,
  host
FROM
  mysql.user;

