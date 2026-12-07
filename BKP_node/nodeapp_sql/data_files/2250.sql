2250

Tue Oct 12 2021 10:57:24 GMT+0100 (GMT+01:00)

 mysql limit results to 10

SELECT
  customerNumber,
  customerName,
  creditLimit
FROM
  customers
ORDER BY
  creditLimit DESC
LIMIT
  10;

