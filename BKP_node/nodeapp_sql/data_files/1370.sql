1370

Tue Oct 12 2021 10:55:53 GMT+0100 (GMT+01:00)

 how to get duplicate records with multiple field in sql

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
  ) b ON a.fieldA = b.fieldA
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
  COUNT(*) > 1 & bull;
SELECT
  first_name,
  COUNT (first_name)
FROM
  employees
GROUP BY
  first_name
HAVING
  (COUNT(first_name) > 1);

