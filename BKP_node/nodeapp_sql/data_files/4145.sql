4145

Tue Oct 12 2021 11:00:37 GMT+0100 (GMT+01:00)

 sql select syntax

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
SELECT
  columname
FROM
  tablename
SELECT
  ime,
  prezime
FROM
  studenti
WHERE
  ime = 'Dejan';
SELECT
  column_name
FROM
  table_name;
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

