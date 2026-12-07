1251

Tue Oct 12 2021 10:55:41 GMT+0100 (GMT+01:00)

 how to check table exists or not in postgresql

SELECT
  1
FROM
  information_schema.tables
WHERE
  table_schema = 'schema_name'
  AND table_name = 'table_name';

