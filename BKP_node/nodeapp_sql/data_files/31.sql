31

Tue Oct 12 2021 10:53:36 GMT+0100 (GMT+01:00)

 Assign value to var in SQL

DECLARE @ EmpIDVariable int;
SELECT
  @ EmpIDVariable = MAX(EmployeeID)
FROM
  HumanResources.Employee;

