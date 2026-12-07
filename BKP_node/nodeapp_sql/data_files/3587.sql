3587

Tue Oct 12 2021 10:59:40 GMT+0100 (GMT+01:00)

 select inside insert query

INSERT INTO
  Customers (CustomerName, City, Country)
SELECT
  SupplierName,
  City,
  Country
FROM
  Suppliers;
#
INSERT INTO
  table2 (column1, column2, column3,...) #
SELECT
  column1,
  column2,
  column3,
...#
FROM
  table1 #
WHERE
  condition;

