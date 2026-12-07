1969

Tue Oct 12 2021 10:56:55 GMT+0100 (GMT+01:00)

 mysql change column

ALTER TABLE
  vendors
ADD
  COLUMN phone VARCHAR(15) AFTER name;
ALTER TABLE
  your_table_name RENAME COLUMN original_column_name TO new_column_name;
ALTER TABLE
  tableName CHANGE ` oldcolname ` ` newcolname ` datatype(length);
ALTER TABLE
  contacts
ADD
  last_name varchar(40) NOT NULL AFTER contact_id,
ADD
  first_name varchar(35) NULL AFTER last_name;
ALTER TABLE
  table_name MODIFY column_name column_definition [ FIRST | AFTER column_name ];
ALTER TABLE
  Persons
ADD
  DateOfBirth date;

