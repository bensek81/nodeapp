4216

Tue Oct 12 2021 11:00:44 GMT+0100 (GMT+01:00)

 sql server insert into

--sql insert quest example INSERT INTO table_name (column1, column2, column3, ...) VALUES (value1, value2, value3, ...);
INSERT INTO
  Customer (FirstName, LastName, City, Country, Phone)
VALUES
  ('Craig', 'Smith', 'New York', 'USA', 1 -01 -993 2800) -- Note: This is specifically for SQL - Oracle -- --------------------------------------------------------------- -- OPTION 1: Insert specific values (other values will be null)  -- syntax  INSERT INTO <TABLE_NAME> (<column1>,<column2>,<column3>,...)  VALUES (<value1>,<value2>,<value3>,...);  -- example INSERT INTO SALES (SALE_ID,ITEM_ID,QUANTITY,AMOUNT) VALUES (631,13,4,59.99); -- --------------------------------------------------------------- -- OPTION 2: Insert a value for every field  -- syntax INSERT INTO <TABLE_NAME> VALUES (<value1>,<value2>,...,<valueN>);  -- example (SALES table only consists of 4 columns) INSERT INTO SALES VALUES (631,13,4,59.99); -- ---------------------------------------------------------------
INSERT INTO
  client (prenom, nom, ville, age)
VALUES
  (
    'R&eacute;becca',
    'Armand',
    'Saint-Didier-des-Bois',
    24
  ),
  (
    'Aim&eacute;e',
    'Hebert',
    'Marigny-le-Ch&acirc;tel',
    36
  ),
  ('Marielle', 'Ribeiro', 'Maill&egrave;res', 27),
  ('Hilaire', 'Savary', 'Conie-Molitard', 58);
INSERT INTO
  table_name (a, b)
VALUES
  (val1, val2);
INSERT INTO
  table_name (a, b)
VALUES
  (val1, val2),
  (val3, val4);
-- 2 rows  -- From a query: INSERT INTO table_name (a, b)  	SELECT val1 AS a, val2 AS b      FROM source_table s 	WHERE s.val1 >= 10;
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

