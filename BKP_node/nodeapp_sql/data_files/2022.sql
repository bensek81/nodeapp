2022

Tue Oct 12 2021 10:57:01 GMT+0100 (GMT+01:00)

 mysql count number of occurrences in a column

SELECT
  name,
  COUNT(*)
FROM
  tablename
GROUP BY
  name
ORDER BY
  COUNT(*) DESC;

