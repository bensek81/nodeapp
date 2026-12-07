3554

Tue Oct 12 2021 10:59:37 GMT+0100 (GMT+01:00)

 see all users mysql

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

