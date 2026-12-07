4564

Tue Oct 12 2021 11:01:21 GMT+0100 (GMT+01:00)

 union all

SELECT
  City
FROM
  Customers
UNION ALL
SELECT
  City
FROM
  Suppliers
ORDER BY
  City;
SELECT
  City
FROM
  Customers
UNION
SELECT
  City
FROM
  Suppliers
ORDER BY
  City;

