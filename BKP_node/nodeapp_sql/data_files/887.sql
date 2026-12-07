887

Tue Oct 12 2021 10:55:04 GMT+0100 (GMT+01:00)

 distinct in sql

SELECT
  DISTINCT column1,
  column2,
...FROM table_name;
When querying data
from
  a table,
  you may get duplicate rows.In order to remove these duplicate rows,
  you use the DISTINCT clause in the
SELECT
  statement.Here is the syntax of the DISTINCT clause:
SELECT
  DISTINCT select_list
FROM
  table_name;
SELECT
  DISTINCT ma_colonne
FROM
  nom_du_tableau
SELECT
  DISTINCT column1,
  column1,
.....FROM TABLE
  /*DISTINCT WILL NOT SELECT THE SAME VALUES IN SAME COLUMN*/
  Distinct: helps to displays the non duplicate records
  when retrieving the records
from
  a table.SELECT DISTINCT FIRST_NAME
FROM
  VISITORS;
SELECT
  DISTINCT FIRST_NAME
FROM
  VISITORS;

