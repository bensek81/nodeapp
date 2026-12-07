106

Tue Oct 12 2021 10:53:43 GMT+0100 (GMT+01:00)

 Full outer join example

SELECT
  Customers.CustomerName,
  Orders.OrderID
FROM
  Customers
  FULL OUTER JOIN Orders ON Customers.CustomerID = Orders.CustomerID
ORDER BY
  Customers.CustomerName;
SELECT
  C.FirstName,
  C.LastName,
  C.Country AS CustomerCountry,
  S.Country AS SupplierCountry,
  S.CompanyName
FROM
  Customer C
  FULL JOIN Supplier S ON C.Country = S.Country
ORDER BY
  C.Country,
  S.Country 123SELECT columns
FROM
  table_A
  FULL OUTER JOIN table_B ON join_conditionsXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
  FULL OUTER JOIN: is used
  when retrieving data
from
  multiple tables
  and will return both table records,
  matching
  and non - matching.

