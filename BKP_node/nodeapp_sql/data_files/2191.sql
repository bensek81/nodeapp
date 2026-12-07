2191

Tue Oct 12 2021 10:57:18 GMT+0100 (GMT+01:00)

 mysql group by month

GROUP BY
  DATE_FORMAT(record_date, '%Y%m')
select
  count(*),
  DATE_FORMAT(timestamp, "%Y-%m-01")
from
  title
group by
  DATE_FORMAT(timestamp, "%Y-%m-01")
GROUP BY
  DATE_FORMAT(created_at, '%Y%m%d')
SELECT
  SUM(foo),
  DATE(mydate)
FROM
  a_table
GROUP BY
  DATE(a_table.mydate);

