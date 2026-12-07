1202

Tue Oct 12 2021 10:55:36 GMT+0100 (GMT+01:00)

 how to add month in update sql

UPDATE
  users
SET
  date = DATEADD(MONTH, 1, date)
UPDATE
  users
SET
  date = DATE_ADD(date, INTERVAL 1 month)
UPDATE
  users
SET
  date = ADD_MONTHS(date, 1)

