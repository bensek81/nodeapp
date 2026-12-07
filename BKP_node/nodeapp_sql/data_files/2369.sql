2369

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select greater than yesterday

SELECT
  *
FROM
  my_table
WHERE
  created_at > DATE_SUB(NOW(), INTERVAL 1 DAY)

