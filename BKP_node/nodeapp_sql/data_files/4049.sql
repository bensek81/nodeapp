4049

Tue Oct 12 2021 11:00:27 GMT+0100 (GMT+01:00)

 sql pivot

SELECT
  * -- Total invoices per gender FROM (     SELECT invoice, gender     FROM sales ) d PIVOT (     sum(invoice)     FOR gender IN ('F' AS "Women", 'M' AS "Men") ); -- Table Sales: CREATE TABLE sales (     gender VARCHAR2(1 BYTE),		-- 'F' or 'M'     invoice NUMBER );
select
  Firstname,
  Amount,
  PostalCode,
  LastName,
  AccountNumber
from
  (
    select
      value,
      columnname
    from
      yourtable
  ) d pivot (
    max(value) for columnname in (
      Firstname,
      Amount,
      PostalCode,
      LastName,
      AccountNumber
    )
  ) piv;
select
  *
from
  (
    select
      game,
      player,
      goals
    from
      yourtable
  ) src pivot (
    sum(goals) for player in ([ John ], [ Paul ], [ Mark ], [ Luke ])
  ) piv
order by
  game
SELECT
  SalesAgent AS PivotSalesAgent,
  India,
  US,
  UK
FROM
  tblAgentsSales PIVOT (SUM(SalesAmount) FOR SalesCountry IN (India, US, UK)) AS testPivotTable
SELECT
  SalesAgent GrpBySalesAgent,
  SalesCountry,
  SUM(SalesAmount) Sales
from
  tblAgentsSales
GROUP BY
  SalesAgent,
  SalesCountry
select
  SalesAgent TableSalesAgent,
  SalesCountry,
  SalesAmount
from
  tblAgentsSales
SELECT
  SalesAgent AS PivotSalesAgent,
  India,
  US,
  UK
FROM
  tblAgentsSales PIVOT (SUM(SalesAmount) FOR SalesCountry IN (India, US, UK)) AS testPivotTable
SELECT
  SalesAgent GrpBySalesAgent,
  SalesCountry,
  SUM(SalesAmount) Sales
from
  tblAgentsSales
GROUP BY
  SalesAgent,
  SalesCountry
select
  SalesAgent TableSalesAgent,
  SalesCountry,
  SalesAmount
from
  tblAgentsSales -- Dynamic Pivot with unknown number of columnnames  DECLARE @cols AS NVARCHAR(MAX),     @query  AS NVARCHAR(MAX)  select @cols = STUFF((SELECT ',' + QUOTENAME(ColumnName)                      from yourtable                     group by ColumnName, id                     order by id             FOR XML PATH(''), TYPE             ).value('.', 'NVARCHAR(MAX)')          ,1,1,'')  set @query = N'SELECT ' + @cols + N' from               (                 select value, ColumnName                 from yourtable             ) x             pivot              (                 max(value)                 for ColumnName in (' + @cols + N')             ) p '  exec sp_executesql @query;

