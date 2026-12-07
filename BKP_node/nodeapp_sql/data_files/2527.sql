2527

Tue Oct 12 2021 10:57:51 GMT+0100 (GMT+01:00)

 mysql where one year ago

select
  *
from
  orders
where
  order_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR);

