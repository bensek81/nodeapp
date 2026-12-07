3665

Tue Oct 12 2021 10:59:48 GMT+0100 (GMT+01:00)

 show database not empty tables postgres

select
  schemaname,
  relname,
  n_tup_ins
from
  pg_stat_all_tables
WHERE
  schemaname = 'public'
ORDER BY
  n_tup_ins

