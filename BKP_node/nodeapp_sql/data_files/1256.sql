1256

Tue Oct 12 2021 10:55:42 GMT+0100 (GMT+01:00)

 how to check which table has data in mysql

mysql >
SELECT
  table_name,
  table_rows - >
FROM
  INFORMATION_SCHEMA.TABLES - >
WHERE
  TABLE_SCHEMA = 'business';

