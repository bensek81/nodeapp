3526

Tue Oct 12 2021 10:59:34 GMT+0100 (GMT+01:00)

 safe update mysql

SET
  SQL_SAFE_UPDATES = 0;
UPDATE
  tablename
SET
  columnname = 1;

