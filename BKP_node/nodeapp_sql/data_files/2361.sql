2361

Tue Oct 12 2021 10:57:35 GMT+0100 (GMT+01:00)

 mysql select count

SELECT
  COUNT(*)
FROM
  count_demos;
Select
  Count(*)
from
  Count_test.dbtest;
select
  table_name,
  sum(table_rows) as sum
from
  information_schema.tables
where
  table_schema = '[DB NAME]'
group by
  table_name
order by
  sum desc;
SELECT
  sum(
    case
      when ` tags_Column ` CONTAINS 'tag2' then 1
      else 0
    end
  ) as tag2,
  sum(
    case
      when ` tags_Column ` CONTAINS 'tag3' then 1
      else 0
    end
  ) as tag3,
.....sum(
    case
      when ` tags_Column ` CONTAINS 'tag256' then 1
      else 0
    end
  ) as tag256,
  sum(
    case
      when ` tags_Column ` CONTAINS ` tag2 `
      OR ` tags_Column ` CONTAINS 'tag3`             then 0 else 1 end ) as doesnt_contains_tags_2_3 FROM `TableContainsTags`

