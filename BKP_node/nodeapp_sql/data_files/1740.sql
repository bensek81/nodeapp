1740

Tue Oct 12 2021 10:56:32 GMT+0100 (GMT+01:00)

 last  24 HOUR data in mysql

SELECT
  *
FROM
  news
WHERE
  date >= now() - INTERVAL 1 DAY;

