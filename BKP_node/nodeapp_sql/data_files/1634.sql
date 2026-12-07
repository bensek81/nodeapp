1634

Tue Oct 12 2021 10:56:22 GMT+0100 (GMT+01:00)

 insert into select sql

--sql insert quest example INSERT INTO table_name (column1, column2, column3, ...) VALUES (value1, value2, value3, ...);
--format INSERT INTO Customers (CustomerName, City, Country) SELECT SupplierName, City, Country FROM Suppliers;  --examples INSERT INTO Customers (CustomerName, City, Country) SELECT SupplierName, City, Country FROM Suppliers;
INSERT INTO
  table2
SELECT
  *
FROM
  table1
WHERE
  condition;
INSERT INTO
  sales.addresses (street, city, state, zip_code)
SELECT
  street,
  city,
  state,
  zip_code
FROM
  sales.customers
ORDER BY
  first_name,
  last_name;
INSERT INTO
  my_table
SELECT
  *
FROM
  source_table;
INSERT INTO
  my_table (a, b, c)
SELECT
  a,
  b,
  c
FROM
  source_table;
INSERT INTO
  my_table (a, b, c)
SELECT
  a,
  b,
  c
FROM
  source_table s
WHERE
  s.my_col >= 10;
Let & rsquo;
s assume that,
we have our employee table.We have to copy this data into another table.For this purpose,
we can use the
INSERT INTO
SELECT
  operator.Before we go ahead
  and do that,
  we would have to create another table that would have the same structure as the given table.& bull;
First create the second table with the same table structure with copied one.& bull;
Then use the syntax: Let & rsquo;
s say employee_duplicate is New table employee is First table that we want to copy it into new table
INSERT INTO
  employee_duplicate
SELECT
  *
FROM
  employee;

