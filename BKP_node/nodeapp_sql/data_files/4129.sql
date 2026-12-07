4129

Tue Oct 12 2021 11:00:35 GMT+0100 (GMT+01:00)

 sql select into variable

SELECT
  NAME,
  ADDRESS,
  PHONE INTO v_employee_name,
  v_employee_address,
  v_employee_phone_number
FROM
  EMPLOYEE
WHERE
  EMPLOYYE_ID = 6;
USE AdventureWorks2014;
GO DECLARE @ MyVariable int;
SET
  @ MyVariable = 1;
-- Terminate the batch by using the GO keyword. GO  -- @MyVariable has gone out of scope and no longer exists.  -- This SELECT statement generates a syntax error because it is -- no longer legal to reference @MyVariable. SELECT BusinessEntityID, NationalIDNumber, JobTitle FROM HumanResources.Employee WHERE BusinessEntityID = @MyVariable;

