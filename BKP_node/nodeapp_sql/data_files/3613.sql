3613

Tue Oct 12 2021 10:59:43 GMT+0100 (GMT+01:00)

 select tables from mysql database

SELECT
  table_name
FROM
  information_schema.tables
WHERE
  table_type = 'base table'
  AND table_name like '%YOUR TABLE NAME%';
SHOW TABLES;
SHOW TABLES
from
  < databasename >;

