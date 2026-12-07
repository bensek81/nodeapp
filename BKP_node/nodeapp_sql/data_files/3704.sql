3704

Tue Oct 12 2021 10:59:52 GMT+0100 (GMT+01:00)

 sort by sql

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
  q.id ASC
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
  are mandatory Used to sort the result data in ascending (default)
  or descending order through the use of ASC
  or DESC keywords.Example: Returns countries in alphabetical order.SELECT *
FROM
  countries
ORDER BY
  name;

