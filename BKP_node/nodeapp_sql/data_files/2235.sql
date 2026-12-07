2235

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql join two tables

SELECT
  user_id,
  user_name
FROM
  users
UNION
SELECT
  organization_id,
  organization_name
FROM
  organizations create table yourTableName (
    select
      *
    from
      yourTableName1
  )
UNION
(
  select
    *
  from
    yourTableName2
);
Joins are used with
select
  statement.it is used to
select
  data
from
  multiple table.Types: MySQL
  INNER JOIN (
    or simple
    join
  ) MySQL
  LEFT OUTER JOIN (
    or
    LEFT JOIN
  ) MySQL
  RIGHT OUTER JOIN (
    or
    RIGHT JOIN
  )
  Inner JOIN: The
  INNER JOIN is used to return all rows
from
  multiple tables
where
  the
  join condition is satisfied.It is the most common type of
  join.Left Outer
  Join: The
  LEFT OUTER JOIN returns all rows
from
  the left hand table specified in the ON condition
  and only those rows
from
  the other table
where
  the
  join condition is fulfilled.Right Outer
  Join: The
  Right Outer Join returns all rows
from
  the RIGHT - hand table specified in the ON condition
  and only those rows
from
  the other table
where
  he
  join condition is fulfilled.

