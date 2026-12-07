4132

Tue Oct 12 2021 11:00:36 GMT+0100 (GMT+01:00)

 sql select max value for each group

select
  name,
  max(value)
from
  out_pumptable
group by
  name

