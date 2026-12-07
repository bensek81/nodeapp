495

Tue Oct 12 2021 10:54:24 GMT+0100 (GMT+01:00)

 change table schema sql server

USE AdventureWorks2012;
GO ALTER SCHEMA HumanResources TRANSFER Person.Address;
GO -- change schema from [dbo] to [exe] IF (NOT EXISTS (SELECT * FROM sys.schemas WHERE name = 'exe'))  BEGIN     EXEC ('CREATE SCHEMA [exe] AUTHORIZATION [dbo]') END  ALTER SCHEMA exe      TRANSFER dbo.Employees

