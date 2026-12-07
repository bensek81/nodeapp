4110

Tue Oct 12 2021 11:00:34 GMT+0100 (GMT+01:00)

 sql select

Used to
select
  data
from
  a database,
  which is then returned in a results
set
.Example 1: Selects all columns
from
  all users.SELECT *
FROM
  users;
Example 2: Selects the first_name
and surname columns
from
  all users.xx
SELECT
  first_name,
  surname
FROM
  users;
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
  TABLE_NAME;
Everything in brackets is optional.SELECT [ all / distinct ] < COL1 >,
< COL2 >,
< COL3 >
FROM
  < TABLE_NAME > [
  JOIN < JOIN_CONDITION > ] [
WHERE
  < CONDITION > ] [
GROUP BY
  < COLUMN_NAME > ] [
HAVING
  < SEARCH_CONDITION > ] [
ORDER BY
  < SORT_SPECIFICATION > ]
SELECT
  *
FROM
  products
WHERE
  stock_count <= 10
ORDER BY
  stock_count ASC;
Mit
SELECT
  k & ouml;
nnen Daten aus der Datenbank abgefragt werden.Es ist die am meissten verbreitete Art.SELECT name
FROM
  country
WHERE
  region = (
    SELECT
      region
    FROM
      country
    WHERE
      name = 'Brasilien'
  )

