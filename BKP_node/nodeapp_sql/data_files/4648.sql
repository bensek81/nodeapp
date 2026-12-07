4648

Tue Oct 12 2021 11:01:29 GMT+0100 (GMT+01:00)

 views in sql

Views are created in order to store your queries as virtual table.If there are a lot of columns
and we don & rsquo;
t want to use all columns
and make the table simpler,
we can create a view
and reuse it repeatedly.Actually,
view does not store any data however,
it contains the retrieve statements to provide reusability.We can create view if we use some queries mostly.create view EmployeeInfo as
select
  first_name | | last_name as "Full Name"
from
  employees;
CREATE VIEW view_name AS
SELECT
  id,
  category,
  MAX(created_at),
  content,
  title
FROM
  table
WHERE
  condition
GROUP BY
  category CREATE VIEW view_name AS
SELECT
  column1,
  column2.....FROM table_name
WHERE
  condition;
view_name: Name for the View table_name: Name of the table condition: Condition to
select
  rows

