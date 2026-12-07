1688

Tue Oct 12 2021 10:56:27 GMT+0100 (GMT+01:00)

 intersection in sql

SELECT
  ID,
  NAME,
  Amount,
  Date
FROM
  Customers
  LEFT JOIN Orders ON Customers.ID = Orders.Customer_id
INTERSECT
SELECT
  ID,
  NAME,
  Amount,
  Date
FROM
  Customers
  RIGHT JOIN Orders ON Customers.ID = Orders.Customer_id;

