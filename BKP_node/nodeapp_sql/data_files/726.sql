726

Tue Oct 12 2021 10:54:47 GMT+0100 (GMT+01:00)

 create user defined table type in sql

CREATE TYPE UT_Employee AS TABLE (
  Emp_Id int NOT NULL,
  EmployeeName nvarchar(MAX),
  EmpSalary varchar(50),
  StateId varchar(50),
  CityId varchar(50)
);
CREATE PROCEDURE USP_Insert_Employee_Infi(@ Employee_Details [ UT_Employee ]) AS BEGIN
INSERT INTO
  dbo.Employee (Emp_Id, EmployeeName, EmpSalary, StateId, CityId)
SELECT
  *
FROM
  @ Employee_Details
END;

