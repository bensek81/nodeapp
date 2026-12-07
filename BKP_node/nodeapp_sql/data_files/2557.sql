2557

Tue Oct 12 2021 10:57:54 GMT+0100 (GMT+01:00)

 myswql show full processlist

select
  *
from
  INFORMATION_SCHEMA.PROCESSLIST
where
  db = 'your_database_name_here';

