882

Tue Oct 12 2021 10:55:03 GMT+0100 (GMT+01:00)

 display table in sql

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
  'test1' AS [ @ class ],
  (
    SELECT
      'test2' as [ @ class ],
      (
        SELECT
          'Name' FOR XML PATH('')
      ) FOR XML PATH('td'),
      type
  ),
  (
    SELECT
      'test3' as [ @ class ],
      (
        SELECT
          'Value' FOR XML PATH('')
      ) FOR XML PATH('td'),
      type
  ) FOR XML PATH('tr'),
  type
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE'
  AND TABLE_CATALOG = db_name()
  and TABLE_NAME like '%table_name%' --to check particular table
SELECT
  *
FROM
  TABLE_NAME;
SELECT
  columname
FROM
  tablename

