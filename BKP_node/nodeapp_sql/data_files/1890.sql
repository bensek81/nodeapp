1890

Tue Oct 12 2021 10:56:47 GMT+0100 (GMT+01:00)

 myql find duplicates

SELECT
  col,
  COUNT(col)
FROM
  table_name
GROUP BY
  col
HAVING
  COUNT(col) > 1;
Code language: SQL (Structured Query Language) (sql)

