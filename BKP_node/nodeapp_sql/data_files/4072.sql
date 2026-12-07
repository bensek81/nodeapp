4072

Tue Oct 12 2021 11:00:30 GMT+0100 (GMT+01:00)

 sql query to get column names and data types in sql server

SELECT
  COLUMN_NAME,
  DATA_TYPE,
  IS_NULLABLE,
  CHARACTER_MAXIMUM_LENGTH,
  NUMERIC_PRECISION,
  NUMERIC_SCALE
FROM
  'your_database_name'.INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_NAME = 'your_table_name';

