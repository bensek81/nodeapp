4181

Tue Oct 12 2021 11:00:41 GMT+0100 (GMT+01:00)

 sql server concat string and int

SELECT
  CONCAT(name, "string_value") AS name
FROM
  users;
SELECT
  'Comments: ' + CAST(9 AS varchar(12)) AS Result;

