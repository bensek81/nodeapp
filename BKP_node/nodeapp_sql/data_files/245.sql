245

Tue Oct 12 2021 10:53:57 GMT+0100 (GMT+01:00)

 T-SQL Add Column

ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  dbo.doc_exa
ADD
  column_b VARCHAR(20) NULL,
  column_c INT NULL;
ALTER TABLE
  table
ADD
  [ COLUMN ] column_name;
ALTER TABLE
  sales.quotations
ADD
  amount DECIMAL (10, 2) NOT NULL,
  customer_name VARCHAR (50) NOT NULL;
Code language: SQL (Structured Query Language) (sql)

