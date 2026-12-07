2494

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update query

UPDATE
  table_name
SET
  variable = 'changed field',
  variable = 'another changed field'
WHERE
  firstline_name = 1;
UPDATE
  table_name
SET
  field1 = 'value 1',
  field2 = 'value 2'
WHERE
  field3 = 'value 3' -- Set New Employee Password  UPDATE employee SET employee.password = '1234' WHERE employee.email = 'emp@gmail.com';
UPDATE
  tableName
SET
  anAttribute = 'Something'
WHERE
  anOtherAttribute = 'SomethingElse' / / All 'SomethingElse'
values
  will become 'Something'
UPDATE
  [ LOW_PRIORITY ] [ IGNORE ] table_name
SET
  column_name1 = expr1,
  column_name2 = expr2,
...[
WHERE
  condition ];
-- Things in brackets are optional -- IGNORE modifier updates rows even if errors occur (ie: the rows that cause errors are simply not updated) UPDATE [IGNORE] table_name  SET      column_name1 = expr1,     column_name2 = expr2,     ... [WHERE      condition]; -- WHERE tells us which rows to update based on said condition

