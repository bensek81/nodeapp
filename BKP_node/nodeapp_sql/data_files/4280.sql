4280

Tue Oct 12 2021 11:00:50 GMT+0100 (GMT+01:00)

 sql show tables

SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE'
  AND TABLE_CATALOG = 'YOUR_Database_name' SHOW TABLES
FROM
  database BY LOVE SINGH
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE'
  AND TABLE_CATALOG = 'YOUR_Database_name' Showing all table: show tables;
Showing table data:
SELECT
  *
  or column_names
FROM
  table_name;
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE'
  AND TABLE_CATALOG = db_name()
  and TABLE_NAME like '%table_name%' --to check particular table

