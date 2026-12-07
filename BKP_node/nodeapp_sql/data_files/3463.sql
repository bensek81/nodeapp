3463

Tue Oct 12 2021 10:59:28 GMT+0100 (GMT+01:00)

 rename table postgres

ALTER TABLE
  table_name RENAME TO new_table_name;
ALTER TABLE
  table_name RENAME column_name TO new_column_name;
ALTER TABLE
  customers RENAME COLUMN name TO customer_name;
ALTER TABLE
  customers RENAME COLUMN phone TO contact_phone;
ALTER TABLE
  distributors RENAME COLUMN address TO city;

