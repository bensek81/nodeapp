3820

Tue Oct 12 2021 11:00:04 GMT+0100 (GMT+01:00)

 sql count if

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
...
  /*COUNT(column_name) will return the number of rows from the column  that are not NULL*/
SELECT
  COUNT(column_name)
FROM
  table_name;
/*COUNT(*) will return the number of rows from the table*/
SELECT
  COUNT(*)
FROM
  table_name;
SELECT
  count(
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

