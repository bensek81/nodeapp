3374

Tue Oct 12 2021 10:59:19 GMT+0100 (GMT+01:00)

 psql kill pid

select
  pg_terminate_backend(pid)
from
  pg_stat_activity
where
  pid = '18765';

