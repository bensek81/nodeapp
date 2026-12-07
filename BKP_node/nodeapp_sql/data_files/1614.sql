1614

Tue Oct 12 2021 10:56:20 GMT+0100 (GMT+01:00)

 inner join

SELECT
  column_name(s)
FROM
  table1
  INNER JOIN table2 ON table1.column_name = table2.column_name;
INNER JOIN is used
when retrieving data
from
  multiple tables
  and will return only matching data.example =
Select
  P.FIRST_NAME,
  M.DRUG_ID
FROM
  PATIENTS P
  INNER JOIN MEDICATIONS M ON P.PATIENTS_ID = M.PATIENTS_ID -- Rows with ID existing in both a, b and c -- JOIN is equivalent to INNER JOIN SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    JOIN table2 b ON a.ID = b.ID   JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000; -- &dArr; Test it &dArr; (Fiddle source link)
  1234567SELECT columns
FROM
  table_A
  INNER JOIN table_B ON join_conditions1
  AND join_conditions2
  INNER JOIN table_C ON join_conditions3
  OR join_conditions4...XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX 123SELECT columns
FROM
  table_A
  INNER JOIN table_B ON join_conditionsXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
SELECT
  character.name,
  inventory.id
FROM
  charactercreator_character AS character,
  charactercreator_character_inventory AS inventory
WHERE
  character.character_id = inventory.character_id;

