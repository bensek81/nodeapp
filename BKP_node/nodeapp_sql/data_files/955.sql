955

Tue Oct 12 2021 10:55:11 GMT+0100 (GMT+01:00)

 duplicate records in sql

SELECT
  username,
  email,
  COUNT(*)
FROM
  users
GROUP BY
  username,
  email
HAVING
  COUNT(*) > 1
SELECT
  name,
  COUNT(email)
FROM
  users
GROUP BY
  email
HAVING
  COUNT(email) > 1 Multiple field =
SELECT
  username,
  email,
  COUNT(*)
FROM
  users
GROUP BY
  username,
  email
HAVING
  COUNT(*) > 1 Single field =
SELECT
  _column,
  COUNT(*)
FROM
  _table
GROUP BY
  _column
HAVING
  COUNT(*) > 1

