2197

Tue Oct 12 2021 10:57:19 GMT+0100 (GMT+01:00)

 mysql how to truncate table with foreign keys

SET
  FOREIGN_KEY_CHECKS = 0;
TRUNCATE table1;
SET
  FOREIGN_KEY_CHECKS = 1;

