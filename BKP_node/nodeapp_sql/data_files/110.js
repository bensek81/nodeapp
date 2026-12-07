110

Tue Oct 12 2021 09:53:44 GMT+0000 (temps universel coordonné)

 Get first name and last name from full name string in SQL

DECLARE @FullName VARCHAR(50) = 'Mark Zuckerberg'
SELECT SUBSTRING(@FullName, 1, CHARINDEX(' ', @FullName) - 1) AS[First Name], SUBSTRING(@FullName, CHARINDEX(' ', @FullName) + 1, LEN(@FullName)) AS[Last Name]

