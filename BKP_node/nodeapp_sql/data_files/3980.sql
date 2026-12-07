3980

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql last week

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
select
  min(date),
  max(date)
from
  calendar
where
  week = datepart(week, getdate() - 7)
  and year = datepart(year, getdate() - 7)

