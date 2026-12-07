1400

Tue Oct 12 2021 10:55:56 GMT+0100 (GMT+01:00)

 how to insert data in sql

--sql insert quest example INSERT INTO table_name (column1, column2, column3, ...) VALUES (value1, value2, value3, ...);
-- Note: This is specifically for SQL - Oracle -- --------------------------------------------------------------- -- OPTION 1: Insert specific values (other values will be null)  -- syntax  INSERT INTO <TABLE_NAME> (<column1>,<column2>,<column3>,...)  VALUES (<value1>,<value2>,<value3>,...);  -- example INSERT INTO SALES (SALE_ID,ITEM_ID,QUANTITY,AMOUNT) VALUES (631,13,4,59.99); -- --------------------------------------------------------------- -- OPTION 2: Insert a value for every field  -- syntax INSERT INTO <TABLE_NAME> VALUES (<value1>,<value2>,...,<valueN>);  -- example (SALES table only consists of 4 columns) INSERT INTO SALES VALUES (631,13,4,59.99); -- ---------------------------------------------------------------
INSERT INTO
  table2
SELECT
  *
FROM
  table1
WHERE
  condition;
/ / to insert value
INSERT INTO
  students
VALUES
  (200, 'Jones', 101);
INSERT INTO
  students
VALUES
  (201, 'Smith', 101);
INSERT INTO
  students VALUE (202, 'Lee', 102);
INSERT INTO
  users (first_name, last_name, address, email)
VALUES
  (
    & lsquo;
Tester & rsquo;
,
& lsquo;
Jester & rsquo;
,
& lsquo;
123 Fake Street,
Sheffield,
United Kingdom & rsquo;
,
& lsquo;
test @ lukeharrison.dev & rsquo;
);
INSERT INTO
  name (...)
VALUES
  (...) Used alongside the
INSERT INTO
  keyword to
add
  new
values
  to a table.Example: Adds a new car to the cars table.INSERT INTO cars (name, model, year)
VALUES
  ('Ford', 'Fiesta', 2010);

