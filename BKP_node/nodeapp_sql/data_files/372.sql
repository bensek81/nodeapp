372

Tue Oct 12 2021 10:54:11 GMT+0100 (GMT+01:00)

 ansi sql count duplicate rows

SELECT
  name,
  email,
  COUNT(*)
FROM
  users
GROUP BY
  name,
  email
HAVING
  COUNT(*) > 1

