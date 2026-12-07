4031

Tue Oct 12 2021 11:00:25 GMT+0100 (GMT+01:00)

 sql order by

SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2;	 	-- col1 DESC then col2 ASC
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
  *
FROM
  employees
ORDER BY
  employees.employee_id DESC;
& middot;
Ascending (ASC) & middot;
Descending (DESC) SQL order of execution defines the execution order of clauses.-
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
SELECT
  DISTINCT column,
  AGG_FUNC(column_or_expression),
  & hellip;
FROM
  mytable
  JOIN another_table ON mytable.column = another_table.column
WHERE
  constraint_expression
GROUP BY
  column
HAVING
  constraint_expression
ORDER BY
  column ASC / DESC
LIMIT
  count OFFSET COUNT;
Used to sort the result data in ascending (default)
or descending order through the use of ASC
or DESC keywords.Example: Returns countries in alphabetical order.SELECT *
FROM
  countries
ORDER BY
  name;

