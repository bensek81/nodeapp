4582

Tue Oct 12 2021 11:01:23 GMT+0100 (GMT+01:00)

 update from table tsql

UPDATE
  table1
SET
  table1.column = table2.column
FROM
  Table1 table1
  INNER JOIN Table2 table2 ON table1.id = table2.id;

