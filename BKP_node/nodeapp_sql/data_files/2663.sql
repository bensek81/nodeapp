2663

Tue Oct 12 2021 10:58:05 GMT+0100 (GMT+01:00)

 oracle avg

SELECT
  AVG(col_name)
FROM
  table_name;
SELECT
  customer,
  AVG(prices)
FROM
  buys
GROUP BY
  customer;

