3630

Tue Oct 12 2021 10:59:45 GMT+0100 (GMT+01:00)

 set all the vluses in calumn in sql to false

UPDATE
  YourTableName
SET
  IsConfirmed = 0
WHERE
  isConfirmed is Null

