4441

Tue Oct 12 2021 11:01:08 GMT+0100 (GMT+01:00)

 string concatenation sql server

SELECT
  'Comments: ' + CAST(9 AS varchar(12)) AS Result;
We use "||" to concatenation in Sql example:
WHERE
  LOWER(FIRST_NAME | | LAST_NAME) LIKE '%d%';
SELECT
  CONCAT('Comments: ', CAST(9 AS varchar(12))) AS Result;

