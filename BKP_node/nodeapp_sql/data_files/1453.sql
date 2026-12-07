1453

Tue Oct 12 2021 10:56:02 GMT+0100 (GMT+01:00)

 how to remove foreign key constraint in sql

ALTER TABLE
  table_name DROP CONSTRAINT fk_name;
USE AdventureWorks2012;
GO
ALTER TABLE
  dbo.DocExe DROP CONSTRAINT FK_Column_B;
GO

