4256

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server select where date

select
  *
from
  test
where
  cast ([ date ] as date) = '03/19/2014';
select
  *
from
  test
where
  datediff(day, date, '03/19/2014') = 0

