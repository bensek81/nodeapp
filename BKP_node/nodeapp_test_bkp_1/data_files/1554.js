1554

Fri Oct 15 2021 11:22:32 GMT+0100 (GMT+01:00)

 sql  select join self

SELECT A.CustomerName AS CustomerName1, B.CustomerName AS CustomerName2, A.City
FROM Customers A, Customers B
WHERE A.CustomerID < > B.CustomerID
AND A.City = B.City
ORDER BY A.City;

