1392

Tue Oct 12 2021 10:55:55 GMT+0100 (GMT+01:00)

 how to get yesterday date in mysql

SELECT
  SUBDATE(NOW(), 1);
SELECT
  *
FROM
  my_table
WHERE
  created_at > DATE_SUB(NOW(), INTERVAL 1 DAY)

