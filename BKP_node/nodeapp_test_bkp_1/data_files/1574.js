1574

Fri Oct 15 2021 11:22:34 GMT+0100 (GMT+01:00)

 sql  select union2

SELECT City, Country FROM Customers
WHERE Country = 'Germany'
UNION
SELECT City, Country FROM Suppliers
WHERE Country = 'Germany'
ORDER BY City;

