1235

Tue Oct 12 2021 10:55:40 GMT+0100 (GMT+01:00)

 how to check data type in sql server

SELECT
  DATA_TYPE
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_NAME = 'yourTableName'
  AND COLUMN_NAME = 'yourColumnName' 10,
  000

