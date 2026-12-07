1390

Tue Oct 12 2021 10:55:55 GMT+0100 (GMT+01:00)

 how to get the size of the database in postgresql

SELECT
  pg_size_pretty(pg_database_size('dbname'));

