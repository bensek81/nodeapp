1023

Tue Oct 12 2021 10:55:18 GMT+0100 (GMT+01:00)

 find table from column name in sql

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

