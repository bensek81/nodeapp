1318

Tue Oct 12 2021 10:55:48 GMT+0100 (GMT+01:00)

 how to delete row in sql

delete from
  TableName
where
  condition;
delete from
  scrumteam
where
  firstname = 'Jack';
delete from
  scrumteam
where
  JobTitle = 'SDET';
-- Deletes all records where `columnName` matches the values in brackets. DELETE FROM tableName WHERE columnName IN ('val1', 'val2', 'val3');
DELETE FROM
  my_table;
-- all rows DELETE FROM my_table WHERE my_id = 12345; DELETE FROM my_table WHERE my_id IN (SELECT id2 FROM my_table2);

