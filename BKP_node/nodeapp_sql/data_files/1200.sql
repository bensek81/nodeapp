1200

Tue Oct 12 2021 10:55:36 GMT+0100 (GMT+01:00)

 how to add column to table sql

ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name varchar(50);
ALTER TABLE
  table
ADD
  COLUMN column VARCHAR (255) NOT NULL AFTER column;
ALTER TABLE
  dbo.doc_exa
ADD
  column_b VARCHAR(20) NULL,
  column_c INT NULL;
ALTER TABLE
  vendors
ADD
  COLUMN phone VARCHAR(15) AFTER name;
Code language: SQL (Structured Query Language) (sql)

