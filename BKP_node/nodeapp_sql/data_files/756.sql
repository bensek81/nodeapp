756

Tue Oct 12 2021 10:54:51 GMT+0100 (GMT+01:00)

 database get 10 user aleatory

SELECT
  t.customerNumber,
  t.customerName
FROM
  customers AS t
ORDER BY
  RAND()
LIMIT
  5;

