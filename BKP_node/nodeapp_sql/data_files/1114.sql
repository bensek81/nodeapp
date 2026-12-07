1114

Tue Oct 12 2021 10:55:27 GMT+0100 (GMT+01:00)

 get number of rows in every table mysql

mysql >
SELECT
  table_name,
  table_rows - >
FROM
  INFORMATION_SCHEMA.TABLES - >
WHERE
  TABLE_SCHEMA = 'business';

