420

Tue Oct 12 2021 10:54:17 GMT+0100 (GMT+01:00)

 between vs in sql

& bull;
BETWEEN operator is used to display rows based on a range of
values
  in a row whereas the IN condition operator is used to check for
values
  contained in a specific
set
  of
values
.& bull;
Example of BETWEEN:
SELECT
  *
FROM
  Students
WHERE
  ROLL_NO BETWEEN 10 AND 50;
& bull;
Example of BETWEEN:
SELECT
  *
FROM
  students
WHERE
  ROLL_NO IN (8, 15, 25);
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
  salary BETWEEN 4000 AND 6000

