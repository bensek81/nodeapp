295

Tue Oct 12 2021 10:54:02 GMT+0100 (GMT+01:00)

 add multiple columns to table sql

/ / Example
ALTER TABLE
  employees
ADD
  last_name VARCHAR(50),
  first_name VARCHAR(40);
ALTER TABLE
  table_name
ADD
  column_1 column_definition,
  column_2 column_definition,
...column_n column_definition;

