3435

Tue Oct 12 2021 10:59:25 GMT+0100 (GMT+01:00)

 redshift running queries

select
  user_name,
  db_name,
  pid,
  query
from
  stv_recents
where
  status = 'Running';

