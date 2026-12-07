2238

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql last 7 days including today

SELECT
  *
FROM
  ` account `
WHERE
  DATE(created_at) > (NOW() - INTERVAL 7 DAY)

