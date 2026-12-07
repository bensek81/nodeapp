3855

Tue Oct 12 2021 11:00:08 GMT+0100 (GMT+01:00)

 sql declare table variable

DECLARE @ table_variable_name TABLE (column_list);
Example: DECLARE @ product_table TABLE (
  product_name VARCHAR(MAX) NOT NULL,
  brand_id INT NOT NULL,
  list_price DEC(11, 2) NOT NULL
);
-- Declare the variable to be used. DECLARE @MyCounter int;  -- Initialize the variable. SET @MyCounter = 0;
DECLARE @ TABLE TABLE(COL1 INT, COL2 VARCHAR(30)) DECLARE @ COURSE_ID AS INT,
@ COURSE_NAME VARCHAR (10);

