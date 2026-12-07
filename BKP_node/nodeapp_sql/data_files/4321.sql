4321

Tue Oct 12 2021 11:00:55 GMT+0100 (GMT+01:00)

 sql union

-- UNION: distinct values (slower) SELECT emp_name AS name from employees UNION        SELECT cust_name AS name from customers;  -- UNION ALL: keeps duplicates (faster) SELECT emp_name AS name from employees UNION ALL       SELECT cust_name AS name from customers;
SELECT
  expression1,
  expression2,
...expression_n
FROM
  tables [
WHERE
  conditions ]
UNION ALL
SELECT
  expression1,
  expression2,
...expression_n
FROM
  tables [
WHERE
  conditions ];
Combines the results
from
  2
  or more
SELECT
  statements
  and returns only distinct
values
.Example: Returns the cities
from
  the events
  and subscribers tables.SELECT city
FROM
  events
UNION
SELECT
  city
from
  subscribers;
UNION
: COMBINES THE RESULT OF 2 QUERY
AND REMOVES DUPLICATE ROWS
AND SORTS BY FIRST COLUMN

