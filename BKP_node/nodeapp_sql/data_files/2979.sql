2979

Tue Oct 12 2021 10:58:38 GMT+0100 (GMT+01:00)

 oracle sql uppercase in where clause

UPDATE
  MyTable
SET
  MyColumn = UPPER(MyColumn)
SELECT
  upper('Hello World');
-- HELLO WORLD SELECT lower('Hello World');		-- hello world
SELECT
  *
FROM
  my_table
WHERE
  upper(MY_COLUMN) = upper('My_String');

