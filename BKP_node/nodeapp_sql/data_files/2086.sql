2086

Tue Oct 12 2021 10:57:08 GMT+0100 (GMT+01:00)

 mysql delete rows

DELETE FROM
  products
WHERE
  product_id = 1;
DELETE FROM
  table_name [
WHERE
  Clause ]
DELETE FROM
  ` table_name ` [
WHERE
  condition ];
DELETE FROM
  table_name
WHERE
  condition;
In this statement: First,
specify the table
from
  which you delete data.Second,
  use a condition to specify which rows to delete in the
WHERE
  clause.for example:
DELETE FROM
  customers
WHERE
  id = 1;
DELETE FROM
  table_name
WHERE
  condition;
To delete data
from
  a table,
  you use the MySQL DELETE statement.The following illustrates the syntax of the DELETE statement:
DELETE FROM
  table_name
WHERE
  condition;
In this statement: First,
specify the table
from
  which you delete data.Second,
  use a condition to specify which rows to delete in the
WHERE
  clause.The DELETE statement will delete rows that match the condition,

