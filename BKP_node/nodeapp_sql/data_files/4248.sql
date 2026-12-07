4248

Tue Oct 12 2021 11:00:47 GMT+0100 (GMT+01:00)

 sql server rtrim everything after character

SELECT
  [ FullName ],
  LEFT([ FullName ], CHARINDEX(',', [ FullName ]) - 1) AS [ Surname ],
  REPLACE(
    SUBSTRING(
      [ FullName ],
      CHARINDEX(',', [ FullName ]),
      LEN([ FullName ])
    ),
    ',',
    ''
  ) AS [ FirstName ]
FROM
  Employee

