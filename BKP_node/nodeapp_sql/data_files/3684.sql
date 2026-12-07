3684

Tue Oct 12 2021 10:59:50 GMT+0100 (GMT+01:00)

 show table columns mysql command line

SHOW COLUMNS
from
  tablename;
SELECT
  COLUMN_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_SCHEMA = 'my_database'
  AND TABLE_NAME = 'my_table';
DESCRIBE my_table;

