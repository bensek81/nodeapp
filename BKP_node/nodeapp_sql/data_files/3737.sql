3737

Tue Oct 12 2021 10:59:55 GMT+0100 (GMT+01:00)

 sql alias

UPDATE
  t
SET
  t.COLUMN = 'UPDATE'
FROM
  DATABASE_TABLE t
WHERE
  t.ID = 1;
-- SELECT my_col_name AS my_alias FROM my_table; SELECT sysdate() AS "Current date";   			-- MySQl Alias SELECT sysdate AS "Current date" FROM dual;   	-- same in Oracle
ALIAS command in SQL is the name that can be given to any table
or a column.This alias name can be referred in
WHERE
  clause to identify a particular table
  or a column.

