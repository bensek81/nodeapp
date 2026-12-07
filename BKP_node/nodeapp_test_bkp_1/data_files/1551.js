1551

Fri Oct 15 2021 11:22:31 GMT+0100 (GMT+01:00)

 sql  select join inner

SELECT Orders.OrderID, Customers.CustomerName
FROM Orders
INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;

