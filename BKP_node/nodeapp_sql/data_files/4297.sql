4297

Tue Oct 12 2021 11:00:52 GMT+0100 (GMT+01:00)

 sql syntax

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
  Used alongside a
WHERE
  clause as a shorthand for multiple
  OR conditions.So instead of:
SELECT
  *
FROM
  users
WHERE
  country = 'USA'
  OR country = 'United Kingdom'
  OR country = 'Russia'
  OR country = 'Australia';
You can use:
SELECT
  *
FROM
  users
WHERE
  country IN ('USA', 'United Kingdom', 'Russia', 'Australia');

