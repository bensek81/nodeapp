934

Tue Oct 12 2021 10:55:09 GMT+0100 (GMT+01:00)

 drop multiple columns in sql

/ / Example
ALTER TABLE
  employees
ADD
  last_name VARCHAR(50),
  first_name VARCHAR(40);
-- SQL Server ALTER TABLE t DROP COLUMN IF EXISTS col1,                     COLUMN IF EXISTS col2;
ALTER TABLE
  TableName DROP COLUMN Column1,
  DROP COLUMN Column2;
ALTER TABLE
  person
add
  [ AdminApproved ] BIT default 'FALSE';

