502

Tue Oct 12 2021 10:54:25 GMT+0100 (GMT+01:00)

 check connections to database postgres

SELECT
  *
FROM
  pg_stat_activity
WHERE
  datname = 'db_name';

