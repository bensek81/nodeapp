3498

Tue Oct 12 2021 10:59:31 GMT+0100 (GMT+01:00)

 return the number of records in a single table mysql

mysql >
SELECT
  table_name,
  table_rows - >
FROM
  INFORMATION_SCHEMA.TABLES - >
WHERE
  TABLE_SCHEMA = 'business';
SELECT
  COUNT(*)
FROM
  customers;
Code language: SQL (Structured Query Language) (sql)

