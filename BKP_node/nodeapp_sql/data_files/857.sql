857

Tue Oct 12 2021 10:55:01 GMT+0100 (GMT+01:00)

 desc sql

SELECT
  id,
  first_name,
  last_name,
FROM
  customer
ORDER BY
  last_name ASC;
/ / this_for_descending_order..SELECT *
FROM
  TableName
ORDER BY
  columnName DESC;
/ / this_for_ascending_order..SELECT *
FROM
  TableName
ORDER BY
  columnName ASC;
Used with
ORDER BY
  to return the data in ascending order.Example: Apples,
  Bananas,
  Peaches,
  Raddish
SELECT
  *
FROM
  Customers
ORDER BY
  CustomerName DESC;
Used with
ORDER BY
  to return the data in descending order.Example: Raddish,
  Peaches,
  Bananas,
  Apples

