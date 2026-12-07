1118

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get primary key of table

SELECT
  a.COLUMN_NAME
FROM
  all_cons_columns a
  INNER JOIN all_constraints c ON a.constraint_name = c.constraint_name
WHERE
  c.table_name = 'TBL'
  AND c.constraint_type = 'P';

