217

Tue Oct 12 2021 10:53:54 GMT+0100 (GMT+01:00)

 SQL Server reset ID

DBCC CHECKIDENT ('table name', RESEED, 0) DBCC CHECKIDENT ('[TestTable]', RESEED, 0);
GO USE < databasename >;
GO DBCC CHECKIDENT ('<tablename>.<columnname>', < value >, < incrementby >);
GO

