1548

Fri Oct 15 2021 11:22:31 GMT+0100 (GMT+01:00)

 sql  select having orderby

SELECT COUNT(CustomerID), Country
FROM Customers
GROUP BY Country
HAVING COUNT(CustomerID) > 5
ORDER BY COUNT(CustomerID) DESC;

