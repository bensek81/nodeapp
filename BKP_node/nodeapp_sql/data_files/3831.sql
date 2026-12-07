3831

Tue Oct 12 2021 11:00:06 GMT+0100 (GMT+01:00)

 sql create new guid

-- Creating a local variable with DECLARE/SET syntax.   DECLARE @myid uniqueidentifier   SET @myid = NEWID()   PRINT 'Value of @myid is: '+ CONVERT(varchar(255), @myid)

