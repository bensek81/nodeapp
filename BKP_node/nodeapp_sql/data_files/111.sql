111

Tue Oct 12 2021 10:53:44 GMT+0100 (GMT+01:00)

 Get the User Name and Domain Name from an Email Address

DECLARE @ Email VARCHAR(50) = 'helper@sql-server-helper.com'
SELECT
  SUBSTRING(@ Email, 1, CHARINDEX('@', @ Email) - 1) AS [ User Name ],
  SUBSTRING(@ Email, CHARINDEX('@', @ Email) + 1, LEN(@ Email)) AS [ Domain Name ]

