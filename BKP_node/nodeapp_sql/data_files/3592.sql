3592

Tue Oct 12 2021 10:59:41 GMT+0100 (GMT+01:00)

 select last row mysql

SELECT
  fields
FROM
  table
ORDER BY
  id DESC
LIMIT
  1;
SELECT
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1
    LIMIT
      1
  ) AS first,
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1 DESC
    LIMIT
      1
  ) AS last;
SELECT
  *
FROM
  tableName
ORDER BY
  col1 DESC
LIMIT
  10;
SELECT
  lastName,
  firstName
FROM
  Customer
WHERE
  lastName LIKE "B%"
  AND city = "Indianapolis"
  AND (
    phone LIKE "%8%"
    OR fax LIKE "%8%"
  )

