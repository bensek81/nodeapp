2406

Tue Oct 12 2021 10:57:39 GMT+0100 (GMT+01:00)

 mysql show category once count how many products

SELECT
  category,
  COUNT(*) as count
FROM
  table
GROUP BY
  category

