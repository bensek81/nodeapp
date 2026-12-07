1022

Tue Oct 12 2021 10:55:18 GMT+0100 (GMT+01:00)

 find string in stored procedure sql server

SELECT
  name
FROM
  sys.procedures
WHERE
  Object_definition(object_id) LIKE '%strHell%'
SELECT
  DISTINCT o.name AS Object_Name,
  o.type_desc
FROM
  sys.sql_modules m
  INNER JOIN sys.objects o ON m.object_id = o.object_id
WHERE
  m.definition Like '%[ABD]%';

