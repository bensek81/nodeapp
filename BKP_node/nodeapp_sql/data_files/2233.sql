2233

Tue Oct 12 2021 10:57:22 GMT+0100 (GMT+01:00)

 mysql join query

SELECT
  m.member_id,
  m.name member,
  c.committee_id,
  c.name committee
FROM
  members m
  INNER JOIN committees c ON c.name = m.name;
-- MySQL INNER JOINS return all rows from multiple tables where the join condition is met.  SELECT columns FROM table1  INNER JOIN table2 ON table1.column = table2.column;  -- LEFT OUTER JOIN -- Another type of join is called a MySQL LEFT OUTER JOIN. This type of join returns all rows from the LEFT-hand table specified in the ON condition and only those rows from the other table where the joined fields are equal (join condition is met).  SELECT columns FROM table1 LEFT JOIN table2 ON table1.column = table2.column;  -- RIGHT OUTER JOIN -- Another type of join is called a MySQL RIGHT OUTER JOIN. This type of join returns all rows from the RIGHT-hand table specified in the ON condition and only those rows from the other table where the joined fields are equal (join condition is met).  SELECT columns FROM table1 RIGHT JOIN table2 ON table1.column = table2.column;  -- The mySQL CROSS JOIN produces a result set which is the number of rows in the first table multiplied by the number of rows in the second table if no WHERE clause is used along with CROSS JOIN. This kind of result is called as Cartesian Product.  -- If WHERE clause is used with CROSS JOIN, it functions like an INNER JOIN.  SELECT columns FROM table1  CROSS JOIN table2;
A relational database consists of multiple related tables linking together using common columns which are known as foreign key columns.Because of this,
data in each table is incomplete
from
  the business perspective.MySQL supports the following types of joins:
  Inner join
  Left join
  Right join
  Cross join The following shows the basic syntax of the
  inner join clause that joins two tables table_1
  and table_2:
SELECT
  column_list
FROM
  table_1
  INNER JOIN table_2 ON join_condition;
SELECT
  column_list
FROM
  table_1
  INNER JOIN table_2 USING (column_name);
SELECT
  column_list
FROM
  table_1
  LEFT JOIN table_2 USING (column_name);
Here is the syntax of the
right join:
SELECT
  column_list
FROM
  table_1
  RIGHT JOIN table_2 ON join_condition;
The following shows the basic syntax of the
cross join clause:
SELECT
  select_list
FROM
  table_1
  CROSS JOIN table_2;
Joins are used with
select
  statement.it is used to
select
  data
from
  multiple table.Types: MySQL
  INNER JOIN (
    or simple
    join
  ) MySQL
  LEFT OUTER JOIN (
    or
    LEFT JOIN
  ) MySQL
  RIGHT OUTER JOIN (
    or
    RIGHT JOIN
  )
  Inner JOIN: The
  INNER JOIN is used to return all rows
from
  multiple tables
where
  the
  join condition is satisfied.It is the most common type of
  join.Left Outer
  Join: The
  LEFT OUTER JOIN returns all rows
from
  the left hand table specified in the ON condition
  and only those rows
from
  the other table
where
  the
  join condition is fulfilled.Right Outer
  Join: The
  Right Outer Join returns all rows
from
  the RIGHT - hand table specified in the ON condition
  and only those rows
from
  the other table
where
  he
  join condition is fulfilled.

