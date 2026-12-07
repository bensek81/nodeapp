4203

Tue Oct 12 2021 11:00:43 GMT+0100 (GMT+01:00)

 sql server execute stored procedure with parameters

CREATE PROCEDURE dbo.uspGetAddress @ City nvarchar(30) AS
SELECT
  *
FROM
  Person.Address
WHERE
  City = @ City EXEC dbo.spGetAddress @ City = 'Bordeaux'

