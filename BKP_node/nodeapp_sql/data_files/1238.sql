1238

Tue Oct 12 2021 10:55:40 GMT+0100 (GMT+01:00)

 how to check default value of column in sql server

SELECT
  object_definition(default_object_id) AS definition
FROM
  sys.columns
WHERE
  name = 'colname'
  AND object_id = object_id('dbo.tablename')

