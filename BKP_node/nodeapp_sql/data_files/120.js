120

Tue Oct 12 2021 09:53:45 GMT+0000 (temps universel coordonné)

 How to convert DateTime to VarChar SQL

--Create test
case DECLARE @myDateTime DATETIME SET @myDateTime = '2008-05-03'--Convert string SELECT LEFT(CONVERT(VARCHAR, @myDateTime, 120), 10)

