410

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 base64 encode sql server

--String to Base64 SELECT CAST('string' as varbinary(max)) FOR XML PATH(''), BINARY BASE64  --Base64 to String SELECT CAST( CAST( 'c3RyaW5n' as XML ).value('.','varbinary(max)') AS varchar(max) )

