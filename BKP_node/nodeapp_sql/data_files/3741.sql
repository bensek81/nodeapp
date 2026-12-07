3741

Tue Oct 12 2021 10:59:56 GMT+0100 (GMT+01:00)

 sql alter table

ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name datatype;
--example ALTER TABLE Customers ADD Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name datatype;
ALTER TABLE
  table
ADD
  COLUMN column VARCHAR (255) NOT NULL AFTER column;
ALTER TABLE
  dbo.doc_exa
ADD
  column_b VARCHAR(20) NULL,
  column_c INT NULL;
-- With check if field already exists  IF NOT EXISTS(SELECT 1 FROM sys.columns            WHERE Name = N'Email'           AND Object_ID = Object_ID(N'dbo.Customers')) BEGIN     	ALTER TABLE Customers     ADD Email varchar(255); END

