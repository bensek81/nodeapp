1342

Tue Oct 12 2021 10:55:50 GMT+0100 (GMT+01:00)

 how to fetch data from database without last column

SELECT
  fields
FROM
  table
ORDER BY
  id DESC
LIMIT
  1;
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

