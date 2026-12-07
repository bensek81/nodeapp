3509

Tue Oct 12 2021 10:59:32 GMT+0100 (GMT+01:00)

 row number mssql

USE AdventureWorks2012;
GO
SELECT
  FirstName,
  LastName,
  TerritoryName,
  ROUND(SalesYTD, 2, 1) AS SalesYTD,
  ROW_NUMBER() OVER(
    PARTITION BY TerritoryName
    ORDER BY
      SalesYTD DESC
  ) AS Row
FROM
  Sales.vSalesPerson
WHERE
  TerritoryName IS NOT NULL
  AND SalesYTD <> 0
ORDER BY
  TerritoryName;
SELECT
  ROW_NUMBER() OVER (
    ORDER BY
      first_name
  ) row_num,
  first_name,
  last_name,
  city
FROM
  sales.customers;
ROW_NUMBER() OVER (
  ORDER BY
    'Column_Name' DESC
) as ROW_NUMBER
select
  ROW_NUMBER() OVER(
    PARTITION BY WorkOrderID
    ORDER BY
      WorkOrderID ASC
  ) AS Row #,
  *
from
  TableName
SELECT
  ROW_NUMBER() OVER (
    ORDER BY
      first_name
  ) row_num,
  first_name,
  last_name,
  city
FROM
  sales.customers;
USE AdventureWorks2012;
GO WITH OrderedOrders AS (
  SELECT
    SalesOrderID,
    OrderDate,
    ROW_NUMBER() OVER (
      ORDER BY
        OrderDate
    ) AS RowNumber
  FROM
    Sales.SalesOrderHeader
)
SELECT
  SalesOrderID,
  OrderDate,
  RowNumber
FROM
  OrderedOrders
WHERE
  RowNumber BETWEEN 50 AND 60;

