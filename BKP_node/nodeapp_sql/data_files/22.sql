22

Tue Oct 12 2021 10:53:35 GMT+0100 (GMT+01:00)

 Add 2 hours to current time in MySQL

SELECT
  *
FROM
  courses
WHERE
  DATE_ADD(NOW(), INTERVAL 2 HOUR) > start_time

