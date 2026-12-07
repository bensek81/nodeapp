3482

Tue Oct 12 2021 10:59:30 GMT+0100 (GMT+01:00)

 reset identity column in sql server

DBCC CHECKIDENT ('table name', RESEED, 0) USE AdventureWorks2012;
GO DBCC CHECKIDENT ('Person.AddressType', RESEED, 10);
GO DBCC CHECKIDENT ('YourTableName', RESEED, 1) DBCC CHECKIDENT ('YourTableName', RESEED, 1) USE < databasename >;
GO DBCC CHECKIDENT ('<tablename>.<columnname>', < value >, < incrementby >);
GO

