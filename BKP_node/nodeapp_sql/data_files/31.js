31

Tue Oct 12 2021 09:53:36 GMT+0000 (temps universel coordonné)

 Assign value to var in SQL

DECLARE @EmpIDVariable int;
SELECT @EmpIDVariable = MAX(EmployeeID) FROM HumanResources.Employee;

