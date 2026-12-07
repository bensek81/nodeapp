1465

Tue Oct 12 2021 10:56:03 GMT+0100 (GMT+01:00)

 how to retrive the today date sql

select
  *
from
  datetimes
where
  dtm >= cast((now()) as date)
  and dtm < cast((now() + interval 1 day) as date);

