4175

Tue Oct 12 2021 11:00:40 GMT+0100 (GMT+01:00)

 sql server change schema of a table

USE AdventureWorks2012;
GO ALTER SCHEMA HumanResources TRANSFER Person.Address;
GO -- change schema from [dbo] to [exe] IF (NOT EXISTS (SELECT * FROM sys.schemas WHERE name = 'exe'))  BEGIN     EXEC ('CREATE SCHEMA [exe] AUTHORIZATION [dbo]') END  ALTER SCHEMA exe      TRANSFER dbo.Employees

