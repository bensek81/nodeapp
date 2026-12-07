4277

Tue Oct 12 2021 11:00:50 GMT+0100 (GMT+01:00)

 sql set

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  table
SET
  nom_colonne_1 = 'nouvelle valeur'
WHERE
  condition SQL >
UPDATE
  CUSTOMERS
SET
  ADDRESS = 'Pune'
WHERE
  ID = 6;
Used alongside
UPDATE
  to
update
  existing data in a table.Example: Updates the value
  and quantity
values
  for an order with an id of 642 in the orders table.UPDATE orders
SET
  value = 19.49,
  quantity = 2
WHERE
  id = 642;

