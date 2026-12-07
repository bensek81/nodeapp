3139

Tue Oct 12 2021 10:58:54 GMT+0100 (GMT+01:00)

 postgres base size

SELECT
  pg_size_pretty(pg_database_size('dbname'));

