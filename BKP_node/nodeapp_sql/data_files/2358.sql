2358

Tue Oct 12 2021 10:57:35 GMT+0100 (GMT+01:00)

 mysql select all table that have field names

SELECT
  DISTINCT TABLE_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  COLUMN_NAME IN('column1', 'column2')
  AND TABLE_SCHEMA = 'schema_name';

