3725

Tue Oct 12 2021 10:59:54 GMT+0100 (GMT+01:00)

 sql add column

ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name datatype;
--example ALTER TABLE Customers ADD Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name varchar(50);
ALTER TABLE
  table_name
ALTER COLUMN
  column_name new_data_type(size);
ALTER TABLE
  table_name
ADD
  column_name datatype;
ALTER TABLE
  table
ADD
  COLUMN column VARCHAR (255) NOT NULL AFTER column;

