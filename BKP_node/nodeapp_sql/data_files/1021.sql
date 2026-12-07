1021

Tue Oct 12 2021 10:55:18 GMT+0100 (GMT+01:00)

 find size of all DB's postgres

CopySELECT pg_database.datname as "database_name",
pg_database_size(pg_database.datname) / 1024 / 1024 AS size_in_mb
FROM
  pg_database
ORDER by
  size_in_mb DESC;

