1347

Tue Oct 12 2021 10:55:50 GMT+0100 (GMT+01:00)

 how to find database collation in postgres

select
  datname,
  datcollate
from
  pg_database;

