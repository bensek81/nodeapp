224

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL get max per id

select
  name,
  max(value)
from
  out_pumptable
group by
  name

