981

Tue Oct 12 2021 10:55:14 GMT+0100 (GMT+01:00)

 exclude rows sql server

SELECT
  Name,
  BirthDate
FROM
  Employee
EXCEPT
SELECT
  Name,
  BirthDate
FROM
  Customer

