4102

Tue Oct 12 2021 11:00:33 GMT+0100 (GMT+01:00)

 sql rownum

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
  t.A,
  t.B,
  t.C,
  ROW_NUMBER() OVER (
    ORDER BY
      t.A
  ) as newId
FROM
  dbo.tableZ AS t
ORDER BY
  t.A;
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
Returns results
where
  the row number meets the passed condition.Example: Returns the top 10 countries
from
  the countries table.SELECT *
FROM
  countries
WHERE
  ROWNUM <= 10;
SELECT
  ROWNUM,
  a.*
FROM
  (
    SELECT
      customers.*
    FROM
      customers
    WHERE
      customer_id > 4500
    ORDER BY
      last_name
  ) a;

