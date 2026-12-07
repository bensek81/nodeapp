1008

Tue Oct 12 2021 10:55:16 GMT+0100 (GMT+01:00)

 find column in all stored procedures sql server

-- Search column in All Objects SELECT OBJECT_NAME(OBJECT_ID), definition FROM sys.sql_modules WHERE definition LIKE '%' + 'BusinessEntityID' + '%' GO

