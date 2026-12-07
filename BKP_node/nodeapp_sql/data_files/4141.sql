4141

Tue Oct 12 2021 11:00:37 GMT+0100 (GMT+01:00)

 sql select second max

Both options you find max as a subset
and then exclude
from
  main
select
  sql >
SELECT
  MAX(col)
FROM
  table
WHERE
  col < (
    SELECT
      MAX(col)
    FROM
      table
  );
sql >
SELECT
  MAX(col)
FROM
  table
WHERE
  col NOT IN (
    SELECT
      MAX(col)
    FROM
      table
  );

