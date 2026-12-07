1212

Tue Oct 12 2021 10:55:38 GMT+0100 (GMT+01:00)

 how to alter table column name in mysql

ALTER TABLE
  your_table_name RENAME COLUMN original_column_name TO new_column_name;
ALTER TABLE
  table_name CHANGE old_column_name new_column_name datatype(length);
ALTER TABLE
  contacts
ADD
  last_name varchar(40) NOT NULL AFTER contact_id,
ADD
  first_name varchar(35) NULL AFTER last_name;

