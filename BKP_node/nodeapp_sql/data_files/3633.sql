3633

Tue Oct 12 2021 10:59:45 GMT+0100 (GMT+01:00)

 set column as unique in sql server

ALTER TABLE
  Persons
ADD
  UNIQUE (ID);
USE AdventureWorks2012;
GO CREATE TABLE Production.TransactionHistoryArchive4 (
  TransactionID int NOT NULL,
  CONSTRAINT AK_TransactionID UNIQUE(TransactionID)
);
GO

