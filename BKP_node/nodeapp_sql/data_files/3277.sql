3277

Tue Oct 12 2021 10:59:09 GMT+0100 (GMT+01:00)

 postgresql if null then 0

select
  coalesce(avg(bar), 0)
from
  foo;

