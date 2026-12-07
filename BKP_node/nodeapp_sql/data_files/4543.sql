4543

Tue Oct 12 2021 11:01:19 GMT+0100 (GMT+01:00)

 tsql reseed identity

USE AdventureWorks2012;
GO DBCC CHECKIDENT ('Person.AddressType', RESEED, 10);
GO

