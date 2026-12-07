1862

Tue Oct 12 2021 10:56:44 GMT+0100 (GMT+01:00)

 ms sql server stored procedure output parameter

CREATE PROCEDURE uspFindProductByModel (@ model_year SMALLINT, @ product_count INT OUTPUT) AS BEGIN
SELECT
  product_name,
  list_price
FROM
  production.products
WHERE
  model_year = @ model_year;
SELECT
  @ product_count = @ @ ROWCOUNT;
END;
Copy CodeCREATE PROCEDURE spGetEmployeeCountByGender @ Gender nvarchar(20),
@ EmployeeCount int Output AS BEGIN
SELECT
  @ EmployeeCount = COUNT(Id)
FROM
  tblEmployee
WHERE
  Gender = @ Gender
END

