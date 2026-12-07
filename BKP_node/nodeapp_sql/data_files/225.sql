225

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL group by having clause

SELECT
  customer_id,
  YEAR (order_date),
  COUNT (order_id) order_count
FROM
  sales.orders
GROUP BY
  customer_id,
  YEAR (order_date)
HAVING
  COUNT (order_id) >= 2
ORDER BY
  customer_id;
Code language: SQL (Structured Query Language) (sql)

