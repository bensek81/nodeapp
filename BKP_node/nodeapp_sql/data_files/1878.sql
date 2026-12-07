1878

Tue Oct 12 2021 10:56:46 GMT+0100 (GMT+01:00)

 mssql subqueries

USE AdventureWorks2016;
GO
SELECT
  Ord.SalesOrderID,
  Ord.OrderDate,
  (
    SELECT
      MAX(OrdDet.UnitPrice)
    FROM
      Sales.SalesOrderDetail AS OrdDet
    WHERE
      Ord.SalesOrderID = OrdDet.SalesOrderID
  ) AS MaxUnitPrice
FROM
  Sales.SalesOrderHeader AS Ord;
GO

