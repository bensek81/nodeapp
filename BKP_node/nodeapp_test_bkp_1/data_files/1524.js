1524

Fri Oct 15 2021 11:22:28 GMT+0100 (GMT+01:00)

 sql  insert into select

INSERT INTO Customers(CustomerName, City, Country)
SELECT SupplierName, City, Country FROM Suppliers;

