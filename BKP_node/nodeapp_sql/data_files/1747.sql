1747

Tue Oct 12 2021 10:56:33 GMT+0100 (GMT+01:00)

 left join sql

/*Two tables: CUSTOMERS table and ORDERS table. ORDERS table contains STATUS attribute.*/
SELECT
  customers.customerNumber,
  customerName,
  orderNumber,
  status
FROM
  customers
  LEFT JOIN orders ON orders.customerNumber = customers.customerNumber;
SELECT
  table1.column1,
  table2.column2...FROM table1
  LEFT JOIN table2 ON table1.common_field = table2.common_field;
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
  Persons.LastName -- LEFT OUTER JOIN is equivalent to LEFT JOIN -- b.VALUE1 is null when ID not in table2 (idem for c.VALUE1 in table3) SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    LEFT OUTER JOIN table2 b ON a.ID = b.ID   LEFT OUTER JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000;  -- &dArr; Test it &dArr; (Fiddle source link)
  #
  LEFT JOIN: Return all rows
from
  the left table,
  even if there are no matches in the right # table syntax - >
SELECT
  column_name(s)
FROM
  table_name1
  LEFT JOIN table_name2 ON table_name1.column_name = table_name2.column_name / / / / example / / / / /
SELECT
  Persons.LastName,
  Persons.FirstName,
  Orders.OrderNo
FROM
  Persons
  LEFT JOIN Orders ON Persons.P_Id = Orders.P_Id
ORDER BY
  Persons.LastName

