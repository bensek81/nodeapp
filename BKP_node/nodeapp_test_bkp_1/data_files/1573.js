1573

Fri Oct 15 2021 11:22:33 GMT+0100 (GMT+01:00)

 sql  select union

SELECT City FROM Customers
UNION
SELECT City FROM Suppliers
ORDER BY City;

