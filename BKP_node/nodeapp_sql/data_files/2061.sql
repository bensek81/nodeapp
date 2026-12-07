2061

Tue Oct 12 2021 10:57:05 GMT+0100 (GMT+01:00)

 mysql date range

select
  *
from
  hockey_stats
where
  game_date between '2012-03-11 00:00:00' and '2012-05-11 23:59:00'
order by
  game_date desc;
select
  *
from
  users
where
  signup_date between '2020-05-01' and '2020-12-10 23:59:59';
/ / Important with the times,
/ / otherwize you will not get all records
from
end date./ / Event if you only have date
and no times in signup_date column

