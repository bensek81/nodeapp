4172

Tue Oct 12 2021 11:00:40 GMT+0100 (GMT+01:00)

 sql server case sensitive search

SELECT
  1
FROM
  dbo.Customers
WHERE
  CustID = @ CustID COLLATE SQL_Latin1_General_CP1_CS_AS
  AND CustPassword = @ CustPassword COLLATE SQL_Latin1_General_CP1_CS_AS

