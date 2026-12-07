77

Tue Oct 12 2021 10:53:40 GMT+0100 (GMT+01:00)

 ERROR 1396 (HY000): Operation DROP USER failed for 'ananyapam'@'%'

select
  user,
  host
from
  mysql.user
where
  user = '<your-user>';

