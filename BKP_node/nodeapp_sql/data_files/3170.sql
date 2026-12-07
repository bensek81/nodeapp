3170

Tue Oct 12 2021 10:58:57 GMT+0100 (GMT+01:00)

 postgres get size of database

SELECT
  pg_size_pretty(pg_database_size('dbname'));

