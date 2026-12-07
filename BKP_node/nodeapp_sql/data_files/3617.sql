3617

Tue Oct 12 2021 10:59:43 GMT+0100 (GMT+01:00)

 select where duplicate mysql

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
  col1,
  COUNT(col1),
  col2,
  COUNT(col2)
FROM
  table_name
GROUP BY
  col1,
  col2
HAVING
  (COUNT(col1) > 1)
  AND (COUNT(col2) > 1);

