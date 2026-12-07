1013

Tue Oct 12 2021 10:55:17 GMT+0100 (GMT+01:00)

 find duplicates mysql column

SELECT
  name,
  COUNT(*) c
FROM
  table
GROUP BY
  name
HAVING
  c > 1;
SELECT
  col,
  COUNT(col)
FROM
  table_name
GROUP BY
  col
HAVING
  COUNT(col) > 1;

