2157

Tue Oct 12 2021 10:57:15 GMT+0100 (GMT+01:00)

 mysql get column names from table

SELECT
  ` COLUMN_NAME `
FROM
  ` INFORMATION_SCHEMA `.` COLUMNS `
WHERE
  ` TABLE_SCHEMA ` = 'yourdatabasename'
  AND ` TABLE_NAME ` = 'yourtablename';
SELECT
  COLUMN_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_SCHEMA = 'my_database'
  AND TABLE_NAME = 'my_table';
SELECT
  table_name,
  column_name
from
  information_schema.columns
WHERE
  column_name LIKE '%column_name_to_search%';

