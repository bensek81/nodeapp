4121

Tue Oct 12 2021 11:00:35 GMT+0100 (GMT+01:00)

 sql select distinct

SELECT
  DISTINCT column1,
  column2,
...FROM table_name;
insert into
  your_table (col1, col2, col3)
select
  distinct col1,
  'newval',
  col3
from
  your_table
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
SELECT
  Country
FROM
  Customers;

