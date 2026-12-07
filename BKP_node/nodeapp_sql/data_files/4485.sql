4485

Tue Oct 12 2021 11:01:13 GMT+0100 (GMT+01:00)

 temp tables in sql server

CREATE TABLE # haro_products (product_name VARCHAR(MAX), list_price DEC(10, 2));
-- CREATE TEMP TABLE  Create Table #MyTempTable (     EmployeeID int );
DECLARE @ TempTable AS TABLE(/ / Mention your columns in here./ /) After that you can
insert into
  this table later.SELECT * INTO # < Temp_Table_Name >
FROM
  < TableName >
WHERE
  < Conditions >
ORDER BY
  < Col_Names OrderSeq > OPTION < Options >

