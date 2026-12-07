4693

Tue Oct 12 2021 11:01:34 GMT+0100 (GMT+01:00)

 what is subquery in sql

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
GO We use subquery in order to get aggregate value in column without grouping data SUBQUERY IS NESTED QUERY INSIDE A
SELECT
,
  INSERT
  OR
UPDATE
  METHODS.OR INSIDE ANOTHER SUBQUERY
UPDATE
  Book
SET
  note = 'editore: ' + (
    SELECT
      name
    FROM
      Publisher
    WHERE
      Publisher.ID = Book.publisher
  )

