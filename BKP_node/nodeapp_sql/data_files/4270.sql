4270

Tue Oct 12 2021 11:00:50 GMT+0100 (GMT+01:00)

 sql server update column based on another table

UPDATE
  Sales_Import
SET
  Sales_Import.AccountNumber = RAN.AccountNumber
FROM
  Sales_Import SI
  INNER JOIN RetrieveAccountNumber RAN ON SI.LeadID = RAN.LeadID;

