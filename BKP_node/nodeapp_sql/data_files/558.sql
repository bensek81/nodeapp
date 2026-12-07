558

Tue Oct 12 2021 10:54:31 GMT+0100 (GMT+01:00)

 condition in count sql

select
  count(
    case
      Position
      when 'Manager' then 1
      else null
    end
  )
from
...select sum(
    case
      Position
      when 'Manager' then 1
      else 0
    end
  )
from
...SELECT count(
    CASE
      WHEN gender = 'F' THEN 1
      ELSE NULL
    END
  ) women_count,
  count(
    CASE
      WHEN gender = 'M' THEN 1
      ELSE NULL
    END
  ) men_count
FROM
  people;
COUNT(
  CASE
    WHEN < condition > THEN 1
  END
)

