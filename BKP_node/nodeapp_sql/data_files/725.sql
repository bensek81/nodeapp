725

Tue Oct 12 2021 10:54:47 GMT+0100 (GMT+01:00)

 create temporary table sql

CREATE TABLE # haro_products (product_name VARCHAR(MAX), list_price DEC(10, 2));
-- CREATE TEMP TABLE  Create Table #MyTempTable (     EmployeeID int );  -- DROP TEMP TABLE IF OBJECT_ID('tempdb..#MyTempTable') IS NOT NULL DROP TABLE #MyTempTable
-- CREATE TEMP TABLE  Create Table #MyTempTable (     EmployeeID int );
SELECT
  * INTO # < Temp_Table_Name >
FROM
  < TableName >
WHERE
  < Conditions >
ORDER BY
  < Col_Names OrderSeq > OPTION < Options >

