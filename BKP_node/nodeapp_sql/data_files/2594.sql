2594

Tue Oct 12 2021 10:57:58 GMT+0100 (GMT+01:00)

 only join in sql

They are functionally equivalent,
but
INNER JOIN can be a bit clearer to read,
especially if the query has other
join types (
  i.e.LEFT
  or RIGHT
  or CROSS
) included in it.

