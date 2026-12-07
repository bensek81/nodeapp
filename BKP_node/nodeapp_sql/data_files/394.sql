394

Tue Oct 12 2021 10:54:14 GMT+0100 (GMT+01:00)

 ascending order mysql

SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2 ASC;	-- col1 DESC then col2 ASC
SELECT
  column_name(s)
FROM
  table_name
ORDER BY
  column_name(s) ASC | DESC
SELECT
  column_name1,
  column_name2,
  column_name3
FROM
  table_name
ORDER BY
  column_name1 [ ASC | DESC ],
  column_name2 [ ASC | DESC ],
...;
To get the sorted result
from
  MySQL
select
  statement we use
order by
  clause with
SELECT
  statement.Syntax:
SELECT
  column_list
FROM
  tablename
ORDER BY
  column_name1 [ ASC ] [ DESC ],
  column_name2 [ ASC ] [ DESC ],
...SELECT select_list
FROM
  table_name
ORDER BY
  column1 [ ASC | DESC ],
  column2 [ ASC | DESC ],
...;
SELECT
  *
FROM
  adminra_RepAda.customerServiceRequests
order by
  insertDate DESC;

