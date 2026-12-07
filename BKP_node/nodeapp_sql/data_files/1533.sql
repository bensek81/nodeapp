1533

Tue Oct 12 2021 10:56:12 GMT+0100 (GMT+01:00)

 how to update random rows in sql

UPDATE
  daTable
SET
  current = current + 1
ORDER BY
  RAND()
LIMIT
  1

