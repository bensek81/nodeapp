38

Tue Oct 12 2021 10:53:36 GMT+0100 (GMT+01:00)

 CTE statement sql server

WITH Employee_CTE (EmployeeNumber, Title) AS (
  SELECT
    NationalIDNumber,
    JobTitle
  FROM
    HumanResources.Employee
)
SELECT
  EmployeeNumber,
  Title
FROM
  Employee_CTE

