1895

Tue Oct 12 2021 10:56:47 GMT+0100 (GMT+01:00)

 mysql 1 day ago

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

