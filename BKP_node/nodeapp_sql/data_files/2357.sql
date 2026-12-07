2357

Tue Oct 12 2021 10:57:35 GMT+0100 (GMT+01:00)

 mysql see users and passwords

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
SELECT
  User,
  Host,
  Password,
  password_expired
FROM
  mysql.user;

