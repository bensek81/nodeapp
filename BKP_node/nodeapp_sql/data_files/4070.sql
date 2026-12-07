4070

Tue Oct 12 2021 11:00:29 GMT+0100 (GMT+01:00)

 sql query to find duplicates in column

SELECT
  name,
  COUNT(email)
FROM
  users
GROUP BY
  email
HAVING
  COUNT(email) > 1

