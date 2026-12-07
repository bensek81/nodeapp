3480

Tue Oct 12 2021 10:59:30 GMT+0100 (GMT+01:00)

 reseed sql table primary key

DBCC CHECKIDENT('TableName', Reseed, 0) DBCC CHECKIDENT ('YourTableName', RESEED, 1) DBCC CHECKIDENT ('YourTableName', RESEED, 0);

