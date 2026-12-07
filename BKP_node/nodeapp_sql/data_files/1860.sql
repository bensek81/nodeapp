1860

Tue Oct 12 2021 10:56:44 GMT+0100 (GMT+01:00)

 ms sql row number over partition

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
-- Uses AdventureWorks      SELECT ROW_NUMBER() OVER(ORDER BY SUM(SalesAmountQuota) DESC)      AS RowNumber,       FirstName, LastName,        CONVERT(varchar(13), SUM(SalesAmountQuota),1) AS SalesQuota    FROM dbo.DimEmployee AS e   INNER JOIN dbo.FactSalesQuota AS sq       ON e.EmployeeKey = sq.EmployeeKey   WHERE e.SalesPersonFlag = 1   GROUP BY LastName, FirstName;

