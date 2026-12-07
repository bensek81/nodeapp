2366

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select distinct rows

When querying data
from
  a table,
  you may get duplicate rows.In order to remove these duplicate rows,
  you use the DISTINCT clause in the
SELECT
  statement.Here is the syntax of the DISTINCT clause:
SELECT
  DISTINCT select_list
FROM
  table_name;
SELECT
  DISTINCT Column_name
FROM
  table_name;
SELECT
  DISTINCT location
FROM
  users;

