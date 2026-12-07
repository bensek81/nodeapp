3576

Tue Oct 12 2021 10:59:39 GMT+0100 (GMT+01:00)

 select duplicates in sql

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
  ) b ON a.fieldA = b.fieldA & bull;
SELECT
  first_name,
  COUNT (first_name)
FROM
  employees
GROUP BY
  first_name
HAVING
  (COUNT(first_name) > 1);

