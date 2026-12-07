3131

Tue Oct 12 2021 10:58:53 GMT+0100 (GMT+01:00)

 postgres DROP and create contraint

ALTER TABLE
  table_name
ADD
  CONSTRAINT constraint_name UNIQUE (column1, column2,...column_n);
ALTER TABLE
  table_name DROP CONSTRAINT constraint_name;

