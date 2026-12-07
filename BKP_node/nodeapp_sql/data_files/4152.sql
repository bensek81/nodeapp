4152

Tue Oct 12 2021 11:00:38 GMT+0100 (GMT+01:00)

 sql server: creating temp table by selecting records from other tables

CREATE TABLE # haro_products (product_name VARCHAR(MAX), list_price DEC(10, 2));
SELECT
  * INTO # < Temp_Table_Name >
FROM
  < TableName >
WHERE
  < Conditions >
ORDER BY
  < Col_Names OrderSeq > OPTION < Options >

