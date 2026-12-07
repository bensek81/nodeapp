26

Tue Oct 12 2021 10:53:35 GMT+0100 (GMT+01:00)

 Add column in table

ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name varchar(50);
ALTER TABLE
  table_name
ADD
  column_name datatype;
ALTER TABLE
  table
ADD
  COLUMN column VARCHAR (255) NOT NULL AFTER column;
ALTER TABLE
  table_name
ADD
  column_name column_definition;
ALTER TABLE
  vendors
ADD
  COLUMN phone VARCHAR(15) AFTER name;
Code language: SQL (Structured Query Language) (sql)

