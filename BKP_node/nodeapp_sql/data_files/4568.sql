4568

Tue Oct 12 2021 11:01:21 GMT+0100 (GMT+01:00)

 unique constraint mssql

ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col_name);
ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col1, col2);
-- Multiple ALTER TABLE table_name ADD col_name NUMBER UNIQUE;				  	-- New field
USE AdventureWorks2012;
GO CREATE TABLE Production.TransactionHistoryArchive4 (
  TransactionID int NOT NULL,
  CONSTRAINT AK_TransactionID UNIQUE(TransactionID)
);
GO

