4056

Tue Oct 12 2021 11:00:28 GMT+0100 (GMT+01:00)

 sql query duplicate rows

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
  COUNT(email) > 1
SELECT
  [ CaseNumber ],
  COUNT(*) AS Occurrences
FROM
  [ CaseCountry ]
GROUP BY
  [ CaseNumber ]
HAVING
  (COUNT(*) > 1)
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

