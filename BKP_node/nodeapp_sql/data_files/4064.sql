4064

Tue Oct 12 2021 11:00:29 GMT+0100 (GMT+01:00)

 sql query order

SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2 ASC;	-- col1 DESC then col2 ASC
/ / this_for_descending_order..SELECT *
FROM
  TableName
ORDER BY
  columnName DESC;
/ / this_for_ascending_order..SELECT *
FROM
  TableName
ORDER BY
  columnName ASC;
SELECT
  q.*
FROM
  (
    SELECT
      TOP 3 *
    FROM
      table
    ORDER BY
      id DESC
  ) q
ORDER BY
  q.id ASC SQL order of execution defines the execution order of clauses.-
Select
  It starts execution with -
from
  (
    Choose
    and
    join tables to get base data
  ) after
from
  -
where
  (filters base data) -
group by
  (Aggregates base data) -
having
  (filters aggregated data) -
select
  (returns final data) -
order by
  (sorts the final data) -
limit
  (limits the returned data to a row count) Only
select
  and
from
  are mandatory

