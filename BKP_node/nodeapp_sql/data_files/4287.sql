4287

Tue Oct 12 2021 11:00:51 GMT+0100 (GMT+01:00)

 sql stored procedure output parameter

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
CREATE PROCEDURE [ dbo ].[ test_Procedure ] @ input VARCHAR(10),
@ output VARCHAR(20) output AS BEGIN IF @ input >= 1 BEGIN
SET
  @ output = 'Result is from procedure';
RETURN;
END
END DECLARE @ get VARCHAR(20);
EXEC test_Procedure 1,
@ get output
SELECT
  @ get Copy CodeCREATE PROCEDURE spGetEmployeeCountByGender @ Gender nvarchar(20),
  @ EmployeeCount int Output AS BEGIN
SELECT
  @ EmployeeCount = COUNT(Id)
FROM
  tblEmployee
WHERE
  Gender = @ Gender
END

