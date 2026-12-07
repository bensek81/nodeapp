3756

Tue Oct 12 2021 10:59:57 GMT+0100 (GMT+01:00)

 sql between date range

SELECT
  *
FROM
  Orders
WHERE
  OrderDate BETWEEN '2021-01-01' AND '2021-07-10';
/*the BETWEEN operator is used to filter the result set within  a certain range. the values can be numbers, texts or dates */
SELECT
  column_name(s)
FROM
  table_name
WHERE
  column_name BETWEEN value1 AND value2;
SELECT
  column_name(s)
FROM
  table_name
WHERE
  column_name BETWEEN value1 AND value2;

