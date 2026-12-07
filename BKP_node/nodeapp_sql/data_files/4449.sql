4449

Tue Oct 12 2021 11:01:09 GMT+0100 (GMT+01:00)

 subquery sql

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
UPDATE
  dataflair_emp1
SET
  salary = 35000
WHERE
  emp_id = (
    SELECT
      emp_id
    FROM
      dataflair_emp1
    WHERE
      post = 'Sr.Manager'
  );
select
  *
from
  dataflair_emp1;
SELECT
  column_name
FROM
  table_name1
WHERE
  VALUE IN (
    SELECT
      column_name
    FROM
      table_name2
    WHERE
      condition
  )

