2180

Tue Oct 12 2021 10:57:18 GMT+0100 (GMT+01:00)

 mysql get yesterday

SELECT
  SUBDATE(NOW(), 1);
SELECT
  *
FROM
  my_table
WHERE
  created_at > DATE_SUB(NOW(), INTERVAL 1 DAY)

