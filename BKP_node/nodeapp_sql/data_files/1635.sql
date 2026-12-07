1635

Tue Oct 12 2021 10:56:22 GMT+0100 (GMT+01:00)

 insert into sql

--sql insert quest example INSERT INTO table_name (column1, column2, column3, ...) VALUES (value1, value2, value3, ...);
-- Note: This is specifically for SQL - Oracle -- --------------------------------------------------------------- -- OPTION 1: Insert specific values (other values will be null)  -- syntax  INSERT INTO <TABLE_NAME> (<column1>,<column2>,<column3>,...)  VALUES (<value1>,<value2>,<value3>,...);  -- example INSERT INTO SALES (SALE_ID,ITEM_ID,QUANTITY,AMOUNT) VALUES (631,13,4,59.99); -- --------------------------------------------------------------- -- OPTION 2: Insert a value for every field  -- syntax INSERT INTO <TABLE_NAME> VALUES (<value1>,<value2>,...,<valueN>);  -- example (SALES table only consists of 4 columns) INSERT INTO SALES VALUES (631,13,4,59.99); -- ---------------------------------------------------------------
--format INSERT INTO Customers (CustomerName, City, Country) SELECT SupplierName, City, Country FROM Suppliers;  --examples INSERT INTO Customers (CustomerName, City, Country) SELECT SupplierName, City, Country FROM Suppliers;
INSERT INTO
  table1 (emp_id, fname)
SELECT
  emp_id,
  fname
FROM
  table2
WHERE
  status = 'Active';
INSERT INTO
  table2
SELECT
  *
FROM
  table1
WHERE
  condition;
/*No List parameters */
INSERT INTO
  table_name
VALUES
  (value1, value2, value3,...);

