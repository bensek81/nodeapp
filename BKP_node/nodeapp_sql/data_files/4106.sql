4106

Tue Oct 12 2021 11:00:33 GMT+0100 (GMT+01:00)

 sql script get all stored procedures from database

SELECT
  SCHEMA_NAME(schema_id) AS [ Schema ],
  name
FROM
  sys.objects
WHERE
  type = 'P';

