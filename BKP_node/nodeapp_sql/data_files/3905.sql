3905

Tue Oct 12 2021 11:00:13 GMT+0100 (GMT+01:00)

 sql exclude duplicates and find even id

SELECT
  DISTINCT city
FROM
  tablename
WHERE
  id % 2 = 0

