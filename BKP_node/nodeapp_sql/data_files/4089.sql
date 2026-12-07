4089

Tue Oct 12 2021 11:00:31 GMT+0100 (GMT+01:00)

 sql remove non numeric characters

SELECT
  REGEXP_REPLACE(fieldname, '[^[:digit:]]', '') AS newfieldname
FROM
  tablename

