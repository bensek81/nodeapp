111

Tue Oct 12 2021 09:53:44 GMT+0000 (temps universel coordonné)

 Get the User Name and Domain Name from an Email Address

DECLARE @Email VARCHAR(50) = 'helper@sql-server-helper.com'
SELECT SUBSTRING(@Email, 1, CHARINDEX('@', @Email) - 1) AS[User Name], SUBSTRING(@Email, CHARINDEX('@', @Email) + 1, LEN(@Email)) AS[Domain Name]

