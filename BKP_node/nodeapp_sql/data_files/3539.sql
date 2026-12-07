3539

Tue Oct 12 2021 10:59:35 GMT+0100 (GMT+01:00)

 search for column name in sql db when i don't know which table it is in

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
Select
  *
from
  INFORMATION_SCHEMA.COLUMNS
where
  COLUMN_NAME LIKE '%MyName%'

