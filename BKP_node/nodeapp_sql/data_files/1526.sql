1526

Tue Oct 12 2021 10:56:11 GMT+0100 (GMT+01:00)

 how to truncate table with foreign key constraint

SET
  FOREIGN_KEY_CHECKS = 0;
TRUNCATE table1;
DELETE FROM
  [ TableName ] DBCC CHECKIDENT ([ TableName ], RESEED, 0)

