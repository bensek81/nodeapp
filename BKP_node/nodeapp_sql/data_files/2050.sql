2050

Tue Oct 12 2021 10:57:04 GMT+0100 (GMT+01:00)

 mysql date - 1 day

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
  MY_DATE_FIELD >= NOW() - INTERVAL 1 DAY...WHERE DATE_FIELD >= DATE_SUB(NOW(), INTERVAL 1 DAY)

