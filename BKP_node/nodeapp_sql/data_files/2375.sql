2375

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select last 15 minutes

SELECT
  name
FROM
  users
WHERE
  created_at > (NOW() - INTERVAL 15 MINUTE)

