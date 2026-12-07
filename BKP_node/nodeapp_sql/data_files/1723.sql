1723

Tue Oct 12 2021 10:56:30 GMT+0100 (GMT+01:00)

 kill a pid redshift

select
  *
from
  pg_terminate_backend(pid)

