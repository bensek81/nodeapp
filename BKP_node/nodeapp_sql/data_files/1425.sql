1425

Tue Oct 12 2021 10:55:59 GMT+0100 (GMT+01:00)

 how to list function in psql

SELECT
  routine_name
FROM
  information_schema.routines
WHERE
  routine_type = 'FUNCTION'
  AND specific_schema = 'public'
  AND routine_name LIKE 'aliasmyfunctions%';

