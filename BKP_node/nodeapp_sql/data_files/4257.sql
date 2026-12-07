4257

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server stored procedure

CREATE PROCEDURE spGetEmployeeCountByGender @ Gender nvarchar(20),
@ EmployeeCount int Output AS BEGIN
SELECT
  @ EmployeeCount = COUNT(Id)
FROM
  tblEmployee
WHERE
  Gender = @ Gender
END IF OBJECT_ID ('Production.uspGetList', 'P') IS NOT NULL DROP PROCEDURE Production.uspGetList;
GO CREATE PROCEDURE Production.uspGetList @ Product varchar(40),
@ MaxPrice money,
@ ComparePrice money OUTPUT,
@ ListPrice money OUT AS
SET
  NOCOUNT ON;
SELECT
  p.[ Name ] AS Product,
  p.ListPrice AS 'List Price'
FROM
  Production.Product AS p
  JOIN Production.ProductSubcategory AS s ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE
  s.[ Name ] LIKE @ Product
  AND p.ListPrice < @ MaxPrice;
-- Populate the output variable @ListPprice.   SET @ListPrice = (SELECT MAX(p.ListPrice)           FROM Production.Product AS p           JOIN  Production.ProductSubcategory AS s              ON p.ProductSubcategoryID = s.ProductSubcategoryID           WHERE s.[Name] LIKE @Product AND p.ListPrice < @MaxPrice);   -- Populate the output variable @compareprice.   SET @ComparePrice = @MaxPrice;   GO

