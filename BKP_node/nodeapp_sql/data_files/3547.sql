3547

Tue Oct 12 2021 10:59:36 GMT+0100 (GMT+01:00)

 search stored procedures by name

select
  *
from
  sys.procedures
where
  name like '%name_of_proc%'
SELECT
  DISTINCT o.name AS Object_Name,
  o.type_desc
FROM
  sys.sql_modules m
  INNER JOIN sys.objects o ON m.object_id = o.object_id
WHERE
  m.definition Like '%[ABD]%';

