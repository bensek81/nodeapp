1575

Fri Oct 15 2021 11:22:34 GMT+0100 (GMT+01:00)

 sql  select union all

SELECT City FROM Customers
UNION ALL
SELECT City FROM Suppliers
ORDER BY City;

