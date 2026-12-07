3302

Tue Oct 12 2021 10:59:12 GMT+0100 (GMT+01:00)

 postgresql print sessions using the database

select
  pid as process_id,
  usename as username,
  datname as database_name,
  client_addr as client_address,
  application_name,
  backend_start,
  state,
  state_change
from
  pg_stat_activity;

