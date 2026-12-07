1652

Tue Oct 12 2021 10:56:24 GMT+0100 (GMT+01:00)

 insert sql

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
-- sql insert using string format           -- you dont need to do this unless you want to specify what                   --    columns you want to insert                                  ⬇️ String = "INSERT INTO Marcas (yourcolumn) VALUES(if your value is string use 'your string' and if is a number you dont use the '')";  -- exemple:                                                      -- because my idcostumer just allows numbers   and that is a text one and i use the ''                                                                                              --    and i dont use the ''                                                                           ⬇️                             ⬇️   ssql = "INSERT INTO Costumer (idcostumer, costumername) VALUES("textboxidcostumer.Text + ", '" + textboxname.Text + "')";

