4255

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server select value large text

SELECT
  CONVERT(XML, [ column_here ]) AS [ Value ]
FROM
  [ TABLE ]
SELECT
  CAST(
    '<![CDATA[' + CAST(column_here as nvarchar(max)) + ']]>' AS XML
  )
FROM
  [ TABLE ]

