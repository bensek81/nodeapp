1533

Fri Oct 15 2021 11:22:30 GMT+0100 (GMT+01:00)

 sql  select any&ss=-1

SELECT ProductName
FROM Products
WHERE ProductID = ANY(SELECT ProductID FROM OrderDetails WHERE Quantity = 10);

