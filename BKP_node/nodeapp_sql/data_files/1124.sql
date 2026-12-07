1124

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get substract count sql

select
  Count(City) - Count(Distinct(City))
from
  Station;

