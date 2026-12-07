2305

Tue Oct 12 2021 10:57:30 GMT+0100 (GMT+01:00)

 mysql previous year

SELECT
  *
FROM
  my_table
WHERE
  YEAR(my_date) = YEAR(DATE_SUB(CURDATE(), INTERVAL 1 YEAR));

