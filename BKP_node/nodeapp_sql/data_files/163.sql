163

Tue Oct 12 2021 10:53:49 GMT+0100 (GMT+01:00)

 MySql get fields of table

SHOW COLUMNS
FROM
  mydb.mytable;
SELECT
  COLUMN_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_SCHEMA = 'my_database'
  AND TABLE_NAME = 'my_table';
DESCRIBE my_table;

