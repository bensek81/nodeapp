418

Tue Oct 12 2021 10:54:17 GMT+0100 (GMT+01:00)

 between keyword sql

# The BETWEEN operator selects a range of data between two
values
.The
values
  can be numbers,
  # text,
  or dates.syntax - >
SELECT
  column_name(s)
FROM
  table_name
WHERE
  column_name BETWEEN value1 AND value2 / / / example / / /
SELECT
  *
FROM
  Persons
WHERE
  LastName BETWEEN 'Hansen' AND 'Pettersen'
Select
  *
From
  employees
Where
  salary >= 4000
  And salary <= 6000 We can also use between
Select
  *
From
  employees
Where
  salary BETWEEN 4000 AND 6000 (Between) operator same as ">= <=" For example:
Select
  *
From
  Employees
Where
  salary Between 4000 AND 6000;

