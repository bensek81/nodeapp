1359

Tue Oct 12 2021 10:55:52 GMT+0100 (GMT+01:00)

 how to force truncate a table in mysql

SET
  FOREIGN_KEY_CHECKS = 0;
TRUNCATE table $ table_name;
SET
  FOREIGN_KEY_CHECKS = 1;
-- If you do not need a condition or limit the rows: TRUNCATE TABLE tblYourTable; -- Not Foreign key constrained  -- Or  SET FOREIGN_KEY_CHECKS = 0;  TRUNCATE YourTable1; TRUNCATE YourTable2;  SET FOREIGN_KEY_CHECKS = 1;  -- -------------------------------------------------------- -- Otherwise: DELETE FROM tblYourTable WHERE condition;  -- Or  DELETE FROM tblYourTable LIMIT row_count;
DELETE FROM
  mytest.instance;
ALTER TABLE
  mytest.instance AUTO_INCREMENT = 1;

