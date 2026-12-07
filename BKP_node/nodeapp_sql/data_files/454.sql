454

Tue Oct 12 2021 10:54:20 GMT+0100 (GMT+01:00)

 cannot truncate a table referenced in a foreign key constraint

SET
  FOREIGN_KEY_CHECKS = 0;
TRUNCATE table $ table_name;
SET
  FOREIGN_KEY_CHECKS = 1;
DELETE FROM
  mytest.instance;
ALTER TABLE
  mytest.instance AUTO_INCREMENT = 1;
As the error says,
you can not truncate tables referenced by foreign keys.Delete should work though...DB:: table('some_table') - > delete();

