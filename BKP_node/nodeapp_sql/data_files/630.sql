630

Tue Oct 12 2021 10:54:38 GMT+0100 (GMT+01:00)

 count in sql and diff

select
  (count(city) - count(distinct city))
from
  station;

