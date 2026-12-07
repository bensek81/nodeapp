3085

Tue Oct 12 2021 10:58:49 GMT+0100 (GMT+01:00)

 pivot table

SELECT
  * -- Total invoices per gender FROM (     SELECT invoice, gender     FROM sales ) d PIVOT (     sum(invoice)     FOR gender IN ('F' AS "Women", 'M' AS "Men") ); -- Table Sales: CREATE TABLE sales (     gender VARCHAR2(1 BYTE),		-- 'F' or 'M'     invoice NUMBER );
  PIVOT (
    SUM(TotalDue) FOR Qyr IN ([ 2013 Q1 ], [ 2013 Q2 ], [ 2013 Q3 ], [ 2013 Q4 ])
  ) AS PivotTable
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
  tblAgentsSales

