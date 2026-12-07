1948

Tue Oct 12 2021 10:56:53 GMT+0100 (GMT+01:00)

 mysql between date range

ex1:
SELECT
  *
FROM
  ` objects `
WHERE
  (
    date_field BETWEEN '2010-01-30 14:15:55' AND '2010-09-29 10:15:55'
  ) ex2:
WHERE
  requireddate BETWEEN CAST('2003-01-01' AS DATE)
  AND CAST('2003-01-31' AS DATE);
select
  *
from
  hockey_stats
where
  game_date between '2012-03-11 00:00:00' and '2012-05-11 23:59:00'
order by
  game_date desc;
-- With implicit CAST SELECT * FROM my_table  	WHERE my_date BETWEEN '2021-06-01 01:12:00' AND '2021-06-30 23:59:59'; -- is EQUIVALENT to SELECT * FROM my_table  	WHERE my_date >= '2021-06-01 01:12:00' AND my_col <= '2021-06-30 23:59:59';
SELECT
  *
FROM
  ` objects `
WHERE
  (
    date_field BETWEEN '2010-01-30 14:15:55' AND '2010-09-29 10:15:55'
  )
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

