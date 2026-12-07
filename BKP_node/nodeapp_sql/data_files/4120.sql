4120

Tue Oct 12 2021 11:00:34 GMT+0100 (GMT+01:00)

 sql select data from last week

select
  id
from
  tbname
where
  date between date_sub(now(), INTERVAL 1 WEEK)
  and now();
select
  id
from
  tbname
where
  date between date_sub(now(), INTERVAL 1 WEEK)
  and now();

