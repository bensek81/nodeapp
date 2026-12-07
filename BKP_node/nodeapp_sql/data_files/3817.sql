3817

Tue Oct 12 2021 11:00:04 GMT+0100 (GMT+01:00)

 sql count duplicate rows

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
  _column,
  COUNT(*)
FROM
  _table
GROUP BY
  _column
HAVING
  COUNT(*) > 1
SELECT
  [ CaseNumber ],
  COUNT(*) AS Occurrences
FROM
  [ CaseCountry ]
GROUP BY
  [ CaseNumber ]
HAVING
  (COUNT(*) > 1)
  /* Gets reps */
SELECT
  fieldA,
  COUNT(*)
FROM
  tableA
GROUP BY
  fieldA
HAVING
  COUNT(*) > 1
  /* Use reps to filter results */
SELECT
  a.*
FROM
  tableA a
  JOIN (
    SELECT
      fieldA,
      COUNT(*) as 'count'
    FROM
      tableA
    GROUP BY
      fieldA
    HAVING
      COUNT(*) > 1
  ) b ON a.fieldA = b.fieldA Multiple field =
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

