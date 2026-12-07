3195

Tue Oct 12 2021 10:59:00 GMT+0100 (GMT+01:00)

 postgres select duplicate columns

select
  Column1,
  Column2,
  count(*)
from
  yourTable
group by
  Column1,
  Column2
HAVING
  count(*) > 1
select
  *
from
  yourTable ou
where
  (
    select
      count(*)
    from
      yourTable inr
    where
      inr.sid = ou.sid
  ) > 1

