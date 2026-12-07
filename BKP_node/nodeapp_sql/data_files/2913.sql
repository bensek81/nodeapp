2913

Tue Oct 12 2021 10:58:31 GMT+0100 (GMT+01:00)

 oracle select invalid views

SELECT
  owner,
  object_type,
  object_name
FROM
  all_objects
WHERE
  status = 'INVALID'

