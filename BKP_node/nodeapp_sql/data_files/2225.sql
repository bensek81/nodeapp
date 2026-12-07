2225

Tue Oct 12 2021 10:57:22 GMT+0100 (GMT+01:00)

 mysql interval 1 day

select
  *
from
  orders
where
  order_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR);
SELECT
  *
FROM
  FOO
WHERE
  MY_DATE_FIELD >= NOW() - INTERVAL 1 DAY

