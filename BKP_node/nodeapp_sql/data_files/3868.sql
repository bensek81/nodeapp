3868

Tue Oct 12 2021 11:00:09 GMT+0100 (GMT+01:00)

 sql delimiter to columns

SELECT
  REVERSE(PARSENAME(REPLACE(REVERSE(myAddress), ',', '.'), 1)) AS [ Street ],
  REVERSE(PARSENAME(REPLACE(REVERSE(myAddress), ',', '.'), 2)) AS [ City ],
  REVERSE(PARSENAME(REPLACE(REVERSE(myAddress), ',', '.'), 3)) AS [ State ]
FROM
  dbo.custAddress;
GO

