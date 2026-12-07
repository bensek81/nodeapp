3501

Tue Oct 12 2021 10:59:32 GMT+0100 (GMT+01:00)

 right join

SELECT
  *
FROM
  table_1
  RIGHT JOIN table_2 ON table_1.common_field = table_2.common_field;
# The
RIGHT JOIN keyword Return all rows
from
  the right table (table_name2),
  even if there are no # matches in the left table (table_name1).syntax - >
SELECT
  column_name(s)
FROM
  table_name1
  RIGHT JOIN table_name2 ON table_name1.column_name = table_name2.column_name / / / / example / / / /
SELECT
  Persons.LastName,
  Persons.FirstName,
  Orders.OrderNo
FROM
  Persons
  RIGHT JOIN Orders ON Persons.P_Id = Orders.P_Id
ORDER BY
  Persons.LastName
  RIGHT JOIN: Matching part
from
  both table
  and unmatching part
from
  right table.SELECT table1.column1,
  table2.column2...FROM table1
  RIGHT JOIN table2 ON table1.common_field = table2.common_field;
123SELECT columns
FROM
  table_A
  LEFT JOIN table_B ON join_conditionsXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX Matching part
from
  both table
  and unmatching part
from
  left table.

