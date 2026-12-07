3382

Tue Oct 12 2021 10:59:20 GMT+0100 (GMT+01:00)

 psql show columns of table

SELECT
  table_name,
  column_name,
  data_type
FROM
  information_schema.columns
WHERE
  table_name = 'city';
Code language: SQL (Structured Query Language) (sql)
SELECT
  table_name,
  column_name,
  data_type
FROM
  information_schema.columns
WHERE
  table_name = 'city';
postgres = # \ d tablename;

