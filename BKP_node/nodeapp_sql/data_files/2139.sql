2139

Tue Oct 12 2021 10:57:14 GMT+0100 (GMT+01:00)

 mysql find most common value

SELECT
  column,
  COUNT(*) AS magnitude
FROM
  table
GROUP BY
  column
ORDER BY
  magnitude DESC
LIMIT
  1

