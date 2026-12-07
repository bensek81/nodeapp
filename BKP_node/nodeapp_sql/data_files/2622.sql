2622

Tue Oct 12 2021 10:58:01 GMT+0100 (GMT+01:00)

 oracle add unique constraint to column

ALTER TABLE
  table_name
ADD
  CONSTRAINT constraint_name UNIQUE (column1, column2,...column_n);
ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col_name);
ALTER TABLE
  table_name
ADD
  CONSTRAINT cst_name UNIQUE (col1, col2);
-- Multiple ALTER TABLE table_name ADD col_name NUMBER UNIQUE;				  	-- New field

