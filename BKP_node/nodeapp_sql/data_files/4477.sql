4477

Tue Oct 12 2021 11:01:12 GMT+0100 (GMT+01:00)

 t sql contains

SELECT
  *
FROM
  mytable
WHERE
  column1 LIKE '%word1%'
  OR column1 LIKE '%word2%'
  OR column1 LIKE '%word3%'
SELECT
  *
FROM
  table
WHERE
  Contains(Column, "test");

