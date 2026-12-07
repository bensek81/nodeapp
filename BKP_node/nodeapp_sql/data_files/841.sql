841

Tue Oct 12 2021 10:54:59 GMT+0100 (GMT+01:00)

 delete record mysql

DELETE FROM
  products
WHERE
  product_id = 1;
DELETE FROM
  table_name
WHERE
  some_column = some_value
DELETE FROM
  table_name [
WHERE
  Clause ]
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
DELETE FROM
  table_name [
WHERE
  Clause ] 1.If the
WHERE
  clause is not specified,
  then all the records will be deleted
from
  the given MySQL table.2.You can specify any condition using the
WHERE
  clause.3.You can delete records in a single table at a time.The
WHERE
  clause is very useful
  when you want to delete selected rows in a table.ref: https: / / www.tutorialspoint.com / mysql / mysql - delete - query.htm

