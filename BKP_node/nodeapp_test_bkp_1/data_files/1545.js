1545

Fri Oct 15 2021 11:22:31 GMT+0100 (GMT+01:00)

 sql  select groupby1

SELECT Shippers.ShipperName, COUNT(Orders.OrderID) AS NumberOfOrders FROM Orders
LEFT JOIN Shippers ON Orders.ShipperID = Shippers.ShipperID
GROUP BY ShipperName;

