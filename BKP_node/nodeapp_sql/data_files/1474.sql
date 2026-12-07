1474

Tue Oct 12 2021 10:56:04 GMT+0100 (GMT+01:00)

 how to search date in sql query

select
  *
from
  test
where
  date between '03/19/2014' and '03/19/2014 23:59:59'
select
  *
from
  test
where
  datediff(day, date, '03/19/2014') = 0

