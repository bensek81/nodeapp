1553

Fri Oct 15 2021 11:22:32 GMT+0100 (GMT+01:00)

 sql  select join right

SELECT Orders.OrderID, Employees.LastName, Employees.FirstName
FROM Orders
RIGHT JOIN Employees
ON Orders.EmployeeID = Employees.EmployeeID
ORDER BY Orders.OrderID;

