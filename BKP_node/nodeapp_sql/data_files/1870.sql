1870

Tue Oct 12 2021 10:56:45 GMT+0100 (GMT+01:00)

 mssql get all table names

SELECT
  c.name AS 'ColumnName',
  t.name AS 'TableName'
FROM
  sys.columns c
  JOIN sys.tables t ON c.object_id = t.object_id
WHERE
  c.name LIKE '%MyName%'
ORDER BY
  TableName,
  ColumnName;
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE'
  AND TABLE_CATALOG = 'YOUR_Database_name'
SELECT
  name
from
  sysobjects
where
  type = 'U' BY LOVE SINGH
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE'
  AND TABLE_CATALOG = 'YOUR_Database_name' Get table containing given field

