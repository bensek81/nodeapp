632

Tue Oct 12 2021 10:54:38 GMT+0100 (GMT+01:00)

 count number of entires by months sql

select
  month(DepotArrivalDate),
  count(*)
from
  tbl_CMS_Container
WHERE
  year(DepotArrivalDate) = '2013'
group by
  month(DepotArrivalDate)

