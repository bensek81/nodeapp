3523

Tue Oct 12 2021 10:59:34 GMT+0100 (GMT+01:00)

 running percentage of total postgres

SELECT
  *,
  (value / SUM(value) OVER ()) AS "% of total"
FROM
  transactions
WHERE
  quarter = '2015-03-31'
  and company_id = 1;

