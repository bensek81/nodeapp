4160

Tue Oct 12 2021 11:00:39 GMT+0100 (GMT+01:00)

 sql server add column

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
ADD
  column_name datatype;
ALTER TABLE
  table
ADD
  COLUMN column VARCHAR (255) NOT NULL AFTER column;
ALTER TABLE
  dbo.doc_exa
ADD
  column_b VARCHAR(20) NULL,
  column_c INT NULL;

