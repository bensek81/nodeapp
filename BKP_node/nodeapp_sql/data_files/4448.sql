4448

Tue Oct 12 2021 11:01:09 GMT+0100 (GMT+01:00)

 sub query in linq

var result =
from
  ord in db.Orders
  join osub in (
    from
      o in db.Orders
    where
      o.region = "Canada"
    select
      o
  ) on ord.orderId equals osub.orderId
select
  new { ord.custId,
  ord.orderDate };

