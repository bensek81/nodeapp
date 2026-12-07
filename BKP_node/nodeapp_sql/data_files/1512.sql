1512

Tue Oct 12 2021 10:56:09 GMT+0100 (GMT+01:00)

 how to stop all connections to a psql 12 database?

# Works for psql 12
select
  pg_terminate_backend(pid)
from
  pg_stat_activity
where
  datname = '<db_name>';

