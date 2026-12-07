110

Tue Oct 12 2021 10:53:44 GMT+0100 (GMT+01:00)

 Get first name and last name from full name string in SQL

DECLARE @ FullName VARCHAR(50) = 'Mark Zuckerberg'
SELECT
  SUBSTRING(@ FullName, 1, CHARINDEX(' ', @ FullName) - 1) AS [ First Name ],
  SUBSTRING(
    @ FullName,
    CHARINDEX(' ', @ FullName) + 1,
    LEN(@ FullName)
  ) AS [ Last Name ]

