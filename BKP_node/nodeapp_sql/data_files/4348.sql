4348

Tue Oct 12 2021 11:00:58 GMT+0100 (GMT+01:00)

 sql where a or b

-- example SELECT Id, ProductName, UnitPrice, Package   FROM Product  WHERE ProductName LIKE 'Cha_' OR ProductName LIKE 'Chan_'
/* AND is a operator that allows you to combine two conditions Both conditions must be true for the row to b e included in the result set */
SELECT
  column_name(s)
FROM
  table_name
WHERE
  column_1 = value_1
  AND column_2 = value_2;

