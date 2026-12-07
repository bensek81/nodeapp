580

Tue Oct 12 2021 10:54:33 GMT+0100 (GMT+01:00)

 constraint unique sql

ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col_name);
ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col1, col2);
-- Multiple ALTER TABLE table_name ADD col_name NUMBER UNIQUE;				  	-- New field
This constraint ensures all
values
  in a column are unique.Example 1 (MySQL): Adds a unique constraint to the id column
  when creating a new users table.CREATE TABLE users (id int NOT NULL, name varchar(255) NOT NULL, UNIQUE (id));
Example 2 (MySQL): Alters an existing column to
add
  a UNIQUE constraint.ALTER TABLE users
ADD
  UNIQUE (id);

