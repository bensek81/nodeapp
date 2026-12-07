2396

Tue Oct 12 2021 10:57:38 GMT+0100 (GMT+01:00)

 mysql set id auto increment

ALTER TABLE
  users AUTO_INCREMENT = 1001;
SET
  @ num: = 0;
UPDATE
  your_table
SET
  id = @ num: = (@ num + 1);
ALTER TABLE
  your_table AUTO_INCREMENT = 1;
SELECT
  AUTO_INCREMENT
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_SCHEMA = 'database_name'
  AND TABLE_NAME = 'table_name';
ALTER TABLE
  User AUTO_INCREMENT = 1;

