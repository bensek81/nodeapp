3044

Tue Oct 12 2021 10:58:45 GMT+0100 (GMT+01:00)

 order by count postgres

select
  count(w.id) as mycount,
  w.company_id,
  c.company_name,
  c.city
from
  companies c
  left join workers w on c.id = w.company_id
group by
  w.company_id,
  c.company_name,
  c.city
order by
  mycount desc;

