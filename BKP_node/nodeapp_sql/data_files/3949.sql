3949

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql in

Used alongside a
WHERE
  clause as a shorthand for multiple
  OR conditions.So instead of:
SELECT
  *
FROM
  users
WHERE
  country = 'USA'
  OR country = 'United Kingdom'
  OR country = 'Russia'
  OR country = 'Australia';
You can use:
SELECT
  *
FROM
  users
WHERE
  country IN ('USA', 'United Kingdom', 'Russia', 'Australia');
(IN) operator in sql like "OR" operator For example:
Select
  *
From
  employees
Where
  department_id "IN" (60, 90);
SQL NOT IN operator is used to filter the result if the
values
  that are mentioned as part of the IN operator is not satisfied.Let & rsquo;
s discuss in detail about SQL NOT IN operator.Syntax:
SELECT
  Column(s)
FROM
  table_name
WHERE
  Column NOT IN (value1, value2...valueN);
SELECT
  Id,
  FirstName,
  LastName,
  Country
FROM
  Customer
WHERE
  Country IN (
    SELECT
      Country
    FROM
      Supplier
  )
SELECT
  EmpId
FROM
  EmployeeDetails
UNION
SELECT
  EmpId
FROM
  EmployeeSalary;
SELECT
  EmpId,
  Salary + Variable as TotalSalary
FROM
  EmployeeSalary;

