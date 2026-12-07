2402

Tue Oct 12 2021 10:57:39 GMT+0100 (GMT+01:00)

 mysql set safe mode off

SET
  SQL_SAFE_UPDATES = 0;
UPDATE
  tablename
SET
  columnname = 1;

