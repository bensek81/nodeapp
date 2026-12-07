1552

Fri Oct 15 2021 11:22:31 GMT+0100 (GMT+01:00)

 sql  select join left

SELECT Customers.CustomerName, Orders.OrderID
FROM Customers
LEFT JOIN Orders
ON Customers.CustomerID = Orders.CustomerID
ORDER BY Customers.CustomerName;

