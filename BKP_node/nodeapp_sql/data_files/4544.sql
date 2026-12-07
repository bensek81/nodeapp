4544

Tue Oct 12 2021 11:01:19 GMT+0100 (GMT+01:00)

 tsql row number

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

