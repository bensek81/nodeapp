2171

Tue Oct 12 2021 10:57:17 GMT+0100 (GMT+01:00)

 mysql get last row

SELECT
  fields
FROM
  table
ORDER BY
  id DESC
LIMIT
  1;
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

