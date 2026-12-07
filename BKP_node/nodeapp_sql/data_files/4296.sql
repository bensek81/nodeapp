4296

Tue Oct 12 2021 11:00:52 GMT+0100 (GMT+01:00)

 sql sum of all rows

SELECT
  SUM(amount)
FROM
  orders;
SELECT
  SUM(amount + bonus)
FROM
  orders;
SELECT
  client_id,
  SUM(amount)
FROM
  orders
GROUP BY
  client_id;

