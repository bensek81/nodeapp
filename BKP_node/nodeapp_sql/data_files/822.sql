822

Tue Oct 12 2021 10:54:57 GMT+0100 (GMT+01:00)

 delete all rows from table mysql

-- If you do not need a condition or limit the rows: TRUNCATE TABLE tblYourTable; -- Not Foreign key constrained  -- Or  SET FOREIGN_KEY_CHECKS = 0;  TRUNCATE YourTable1; TRUNCATE YourTable2;  SET FOREIGN_KEY_CHECKS = 1;  -- -------------------------------------------------------- -- Otherwise: DELETE FROM tblYourTable WHERE condition;  -- Or  DELETE FROM tblYourTable LIMIT row_count;
/* Will delete all rows from your table. Next insert will take next auto increment id. */
DELETE from
  tableName;
/* Will delete all rows from your table but it will start from new row with 1. */
TRUNCATE tableName;
DELETE FROM
  table_name;
-- Quick, no possible rollback TRUNCATE TABLE my_table; -- With rollback DELETE FROM my_table; COMMIT;
TRUNCATE tablename
DELETE FROM
  table_name
WHERE
  condition;
In this statement: First,
specify the table
from
  which you delete data.Second,
  use a condition to specify which rows to delete in the
WHERE
  clause.for example:
DELETE FROM
  customers
WHERE
  id = 1;

