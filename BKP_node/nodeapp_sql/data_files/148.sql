148

Tue Oct 12 2021 10:53:47 GMT+0100 (GMT+01:00)

 MySQL DISTINCT

SELECT
  COUNT(DISTINCT productId)
from
  table_name
WHERE
  keyword = '$keyword'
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
  DISTINCT column1,
  column1,
.....FROM TABLE
  /*DISTINCT WILL NOT SELECT THE SAME VALUES IN SAME COLUMN*/
SELECT
  DISTINCT Column_name
FROM
  table_name;
SELECT
  DISTINCT location
FROM
  users;

