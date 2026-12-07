3022

Tue Oct 12 2021 10:58:42 GMT+0100 (GMT+01:00)

 oracle unique constraint multiple columns

ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col_name);
ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col1, col2);
-- Multiple ALTER TABLE table_name ADD col_name NUMBER UNIQUE;				  	-- New field

