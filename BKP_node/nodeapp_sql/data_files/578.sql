578

Tue Oct 12 2021 10:54:32 GMT+0100 (GMT+01:00)

 consistency in sql server

SELECT
  TH.TransactionID,
  TH.ProductID,
  TH.ReferenceOrderID,
  TH.ReferenceOrderLineID,
  TH.TransactionDate,
  TH.TransactionType,
  TH.Quantity,
  TH.ActualCost
FROM
  Production.TransactionHistory AS TH
WHERE
  TH.ReferenceOrderID = (
    SELECT
      TOP (1) TH2.ReferenceOrderID
    FROM
      Production.TransactionHistory AS TH2
    WHERE
      TH2.TransactionType = N 'P'
    ORDER BY
      TH2.Quantity DESC,
      TH2.ReferenceOrderID ASC
  );

