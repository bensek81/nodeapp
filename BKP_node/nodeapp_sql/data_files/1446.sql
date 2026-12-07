1446

Tue Oct 12 2021 10:56:01 GMT+0100 (GMT+01:00)

 how to put 0 or 000 depending IDCustomer length in sql server

SELECT
  FORMAT(EmployeeID, '000000')
FROM
  dbo.RequestItems
WHERE
  ID = 0

