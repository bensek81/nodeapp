581

Tue Oct 12 2021 10:54:33 GMT+0100 (GMT+01:00)

 continue in sql

DECLARE @ counter INT = 0;
WHILE @ counter < 5 BEGIN
SET
  @ counter = @ counter + 1;
IF @ counter = 3 CONTINUE;
PRINT @ counter;
END / / 1 2 4 5

