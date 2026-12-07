3796

Tue Oct 12 2021 11:00:02 GMT+0100 (GMT+01:00)

 sql concat string with column value

SELECT
  CONCAT(name, "string_value") AS name
FROM
  users;
SELECT
  'Comments: ' + CAST(9 AS varchar(12)) AS Result;

