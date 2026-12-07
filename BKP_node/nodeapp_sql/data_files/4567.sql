4567

Tue Oct 12 2021 11:01:21 GMT+0100 (GMT+01:00)

 union vs union all in sql

UNION ALL
: COMBINES THE RESULT OF 2 QUERY
AND DOESN 'T REMOVE DUPLICATE ROWS AND DOESN' T SORT BY FIRST COLUMN
UNION
: COMBINES THE RESULT OF 2 QUERY
AND REMOVES DUPLICATE ROWS
AND SORTS BY FIRST COLUMN
SELECT
  expression1,
  expression2,
...expression_n
FROM
  tables [
WHERE
  conditions ]
UNION ALL
SELECT
  expression1,
  expression2,
...expression_n
FROM
  tables [
WHERE
  conditions ];
Combines the results
from
  2
  or more
SELECT
  statements
  and returns only distinct
values
.Example: Returns the cities
from
  the events
  and subscribers tables.SELECT city
FROM
  events
UNION
SELECT
  city
from
  subscribers;
/* UNION AND UNION ALL*/
union
and
union all
operator in sql server are used to combine the result -
set
  of two
  or more
select
  queries.union remove duplicate rows,
where
  as
union all
doesn 't. .e.g_ SELECT Column_List from Table_Name UNION SELECT Column_List from Table_Name /--------------------------------------------/ .e.g_ SELECT Column_List from Table_Name UNION ALL  SELECT Column_List from Table_Name  /* UNION AND JOIN */ Union combine rows from 2 or more tables, where as  join combine columns from 2 or more tables. 
UNION ALL: COMBINES THE RESULT OF 2 QUERY AND DOESN' T REMOVE DUPLICATE ROWS
AND DOESN 'T SORT BY FIRST COLUMN  UNION: COMBINES THE RESULT OF 2 QUERY AND REMOVES DUPLICATE ROWS AND SORTS BY FIRST COLUMN 
UNION ALL: COMBINES THE RESULT OF 2 QUERY AND DOESN' T REMOVE DUPLICATE ROWS
AND DOESN 'T SORT BY FIRST COLUMN

