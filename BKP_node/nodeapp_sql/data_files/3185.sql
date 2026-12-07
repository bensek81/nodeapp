3185

Tue Oct 12 2021 10:58:59 GMT+0100 (GMT+01:00)

 postgres list tables and row counts

SELECT
  schemaname,
  relname,
  n_live_tup
FROM
  pg_stat_user_tables
ORDER BY
  n_live_tup DESC;

