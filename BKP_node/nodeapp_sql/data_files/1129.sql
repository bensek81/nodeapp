1129

Tue Oct 12 2021 10:55:29 GMT+0100 (GMT+01:00)

 get table which have specific columns in mysql

SELECT
  DISTINCT TABLE_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  COLUMN_NAME IN ('columnA', 'ColumnB')
  AND TABLE_SCHEMA = 'YourDatabase';

