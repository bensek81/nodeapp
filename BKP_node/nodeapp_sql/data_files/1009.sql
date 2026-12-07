1009

Tue Oct 12 2021 10:55:17 GMT+0100 (GMT+01:00)

 find column name in database

SELECT
  COLUMN_NAME AS 'ColumnName',
  TABLE_NAME AS 'TableName'
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  COLUMN_NAME LIKE '%MyName%'
ORDER BY
  TableName,
  ColumnName;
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
  c.name AS 'ColumnName',
  t.name AS 'TableName'
FROM
  sys.columns c
  JOIN sys.tables t ON c.object_id = t.object_id
WHERE
  c.name LIKE '%columnName%'
ORDER BY
  TableName,
  ColumnName;
Get table containing given field

