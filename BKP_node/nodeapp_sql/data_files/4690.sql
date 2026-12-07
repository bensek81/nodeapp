4690

Tue Oct 12 2021 11:01:33 GMT+0100 (GMT+01:00)

 what is rownum in oracle

For each row returned by a query,
the ROWNUM pseudocolumn returns a number indicating the order in which Oracle selects the row
from
  a table
  or
set
  of joined rows.The results can vary depending on the way the rows are accessed....You can use ROWNUM to
limit
  the number of rows returned by a query,
  as in this example:
SELECT
  *
FROM
  employees
WHERE
  ROWNUM < 10;
If an
ORDER BY
  clause follows ROWNUM in the same query,
  then the rows will be reordered by the
ORDER BY
  clause.The results can vary depending on the way the rows are accessed.

