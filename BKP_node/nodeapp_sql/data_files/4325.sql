4325

Tue Oct 12 2021 11:00:55 GMT+0100 (GMT+01:00)

 sql update from different table

# SQL Server
UPDATE
  Sales_Import
SET
  Sales_Import.AccountNumber = RAN.AccountNumber
FROM
  Sales_Import SI
  INNER JOIN RetrieveAccountNumber RAN ON SI.LeadID = RAN.LeadID;
# MySQL & MariaDB
UPDATE
  Sales_Import SI,
  RetrieveAccountNumber RAN
SET
  SI.AccountNumber = RAN.AccountNumber
WHERE
  SI.LeadID = RAN.LeadID;

