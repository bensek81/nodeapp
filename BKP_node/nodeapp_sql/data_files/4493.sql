4493

Tue Oct 12 2021 11:01:14 GMT+0100 (GMT+01:00)

 this week mysql

SELECT
  *
FROM
  your_table
WHERE
  YEARWEEK(` date `, 1) = YEARWEEK(CURDATE(), 1) DAYOFWEEK(date)

