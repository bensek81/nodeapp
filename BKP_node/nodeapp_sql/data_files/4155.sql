4155

Tue Oct 12 2021 11:00:38 GMT+0100 (GMT+01:00)

 sql server: query to find out all the places where the table is used

SELECT
  DISTINCT o.name AS Object_Name,
  o.type_desc
FROM
  sys.sql_modules m
  INNER JOIN sys.objects o ON m.object_id = o.object_id
WHERE
  m.definition Like '%WhateverIAmSearchingFor%'

