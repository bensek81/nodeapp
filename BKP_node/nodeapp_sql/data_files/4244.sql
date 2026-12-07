4244

Tue Oct 12 2021 11:00:47 GMT+0100 (GMT+01:00)

 sql server reset identity

DBCC CHECKIDENT ('table name', RESEED, 0) USE AdventureWorks2012;
GO DBCC CHECKIDENT ('Person.AddressType', RESEED, 10);
GO DBCC CHECKIDENT ('YourTableName', RESEED, 1)
/*If you have delete all the rows in a table, and you want to reset the identity column value, use this*/
DBCC CHECKIDENT ('Table_Name', RESEED, 0) USE < databasename >;
GO DBCC CHECKIDENT ('<tablename>.<columnname>', < value >, < incrementby >);
GO

