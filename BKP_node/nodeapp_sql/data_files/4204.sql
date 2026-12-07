4204

Tue Oct 12 2021 11:00:43 GMT+0100 (GMT+01:00)

 sql server find all foreign keys that reference a column

EXEC sp_fkeys 'TableName'
SELECT
  OBJECT_NAME(f.parent_object_id) TableName,
  COL_NAME(fc.parent_object_id, fc.parent_column_id) ColName
FROM
  sys.foreign_keys AS f
  INNER JOIN sys.foreign_key_columns AS fc ON f.OBJECT_ID = fc.constraint_object_id
  INNER JOIN sys.tables t ON t.OBJECT_ID = fc.referenced_object_id
WHERE
  OBJECT_NAME (f.referenced_object_id) = 'YourTableName'

