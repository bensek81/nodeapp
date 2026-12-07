1530

Fri Oct 15 2021 11:22:29 GMT+0100 (GMT+01:00)

 sql  select alias table

SELECT o.OrderID, o.OrderDate, c.CustomerName
FROM Customers AS c, Orders AS o
WHERE c.CustomerName = 'Around the Horn'
AND c.CustomerID = o.CustomerID;

