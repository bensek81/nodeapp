2774

Tue Oct 12 2021 10:58:17 GMT+0100 (GMT+01:00)

 oracle finding duplicate records

SELECT
  column_name,
  COUNT(column_name)
FROM
  table_name
GROUP BY
  column_name
HAVING
  COUNT(column_name) > 1;

