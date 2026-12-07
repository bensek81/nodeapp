1516

Fri Oct 15 2021 11:22:28 GMT+0100 (GMT+01:00)

 sql  case2

SELECT CustomerName, City, Country FROM Customers
ORDER BY(CASE WHEN City IS NULL THEN Country ELSE City END);

