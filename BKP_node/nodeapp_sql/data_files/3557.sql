3557

Tue Oct 12 2021 10:59:37 GMT+0100 (GMT+01:00)

 select

<
select
  > < option value = "actual value 1" > Display Text 1 < / option > < option value = "actual value 2" > Display Text 2 < / option > < option value = "actual value 3" > Display Text 3 < / option > < /
select
  > < label for = "cars" > Choose a car: < / label > <
select
  id = "cars" > < option value = "volvo" > Volvo < / option > < option value = "saab" > Saab < / option > < option value = "mercedes" > Mercedes < / option > < option value = "audi" > Audi < / option > < /
select
  > <
select
  class = "form-select" > < option selected > Open this
select
  menu < / option > < option value = "1" > One < / option > < option value = "2" > Two < / option > < option value = "3" > Three < / option > < /
select
  >
select
  [ all / distinct ] < COL1 >,
  < COL2 >,
  < COL3 >
from
  < TABLE_NAME > [
  join < JOIN_CONDITION > ] [
where
  < CONDITION > ] [
group by
  < COLUMN_NAME > ] [
having
  < SEARCH_CONDITION > ] [
order by
  < SORT_SPECIFICATION > ]
  /* Specifically for SQL -> Oracle  LEGEND:  [...]   :   optional entries <...>   :   your specific entry */
SELECT
  *
FROM
  table
WHERE
  condition
GROUP BY
  expression
HAVING
  condition {
UNION
|
INTERSECT
|
EXCEPT
}
ORDER BY
  expression
LIMIT
  count OFFSET start
SELECT
  *
FROM
  TABLE_NAME;

