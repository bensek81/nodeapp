3268

Tue Oct 12 2021 10:59:09 GMT+0100 (GMT+01:00)

 postgresql get last 10 records

SELECT
  *
from
  < table_name >
order by
  "Date" DESC
LIMIT
  10;
select
  last_value("name") over(
    order by
      created_at desc
  ) as name
from
  profile

