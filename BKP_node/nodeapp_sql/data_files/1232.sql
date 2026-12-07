1232

Tue Oct 12 2021 10:55:40 GMT+0100 (GMT+01:00)

 how to change the value of a table in sql

UPDATE
  employees
SET
  address = '1300 Carter St',
  city = 'San Jose',
  postalcode = 95125,
  region = 'CA'
WHERE
  employeeID = 3;

