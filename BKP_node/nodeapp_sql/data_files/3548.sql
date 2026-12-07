3548

Tue Oct 12 2021 10:59:36 GMT+0100 (GMT+01:00)

 search text in all sql server stored procedure

SELECT
  OBJECT_NAME(object_id)
FROM
  sys.sql_modules
WHERE
  OBJECTPROPERTY(object_id, 'IsProcedure') = 1
  AND definition LIKE '%Foo%'
SELECT
  DISTINCT o.name AS Object_Name,
  o.type_desc
FROM
  sys.sql_modules m
  INNER JOIN sys.objects o ON m.object_id = o.object_id
WHERE
  m.definition Like '%[ABD]%';

