103

Tue Oct 12 2021 10:53:43 GMT+0100 (GMT+01:00)

 Find all triggers in database

SELECT
  name,
  is_instead_of_trigger
FROM
  sys.triggers
WHERE
  type = 'TR';

