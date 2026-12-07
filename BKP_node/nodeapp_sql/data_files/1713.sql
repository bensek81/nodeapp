1713

Tue Oct 12 2021 10:56:29 GMT+0100 (GMT+01:00)

 join vs inner join

They are functionally equivalent,
but
INNER JOIN can be a bit clearer to read,
especially if the query has other
join types (
  i.e.LEFT
  or RIGHT
  or CROSS
) included in it.-- Rows with ID existing in both a and b -- JOIN is equivalent to INNER JOIN SELECT a.ID, a.NAME, b.VALUE1 FROM table1 a    JOIN table2 b ON a.ID = b.ID WHERE a.ID >= 1000; -- &dArr; Test it &dArr; (Fiddle source link)
INNER JOIN: is used
when retrieving data
from
  multiple tables
  and will return only matching data.FULL OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return both table records,
  matching
  and non - matching.INNER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return only matching data.LEFT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return left table
  and any matching right table records.RIGHT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return right table
  and any matching left table records
  FULL OUTER JOIN: is used
  when retrieving data
from
  multiple tables
  and will return both table records,
  matching
  and non - matching.

