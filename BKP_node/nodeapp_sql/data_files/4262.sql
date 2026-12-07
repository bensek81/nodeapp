4262

Tue Oct 12 2021 11:00:49 GMT+0100 (GMT+01:00)

 sql server throw exception

THROW 51000,
'The record does not exist.',
1;
USE tempdb;
GO CREATE TABLE dbo.TestRethrow (ID INT PRIMARY KEY);
BEGIN TRY INSERT dbo.TestRethrow(ID)
VALUES
(1);
--  Force error 2627, Violation of PRIMARY KEY constraint to be raised.       INSERT dbo.TestRethrow(ID) VALUES(1);   END TRY   BEGIN CATCH          PRINT 'In catch block.';       THROW;   END CATCH;

