1543

Fri Oct 15 2021 11:22:31 GMT+0100 (GMT+01:00)

 sql  select exists

SELECT SupplierName
FROM Suppliers
WHERE EXISTS(SELECT ProductName FROM Products WHERE Products.SupplierID = Suppliers.supplierID AND Price < 20);

