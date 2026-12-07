823

Tue Oct 12 2021 10:54:57 GMT+0100 (GMT+01:00)

 delete all rows from table sql

DELETE FROM
  table_name;
-- Quick, no possible rollback TRUNCATE TABLE my_table; -- With rollback DELETE FROM my_table; COMMIT;
DELETE FROM
  table1 # delete all record
DELETE FROM
  table_name;
/ / will delete the table data without affecting the table structue -- Deletes all records where `columnName` matches the values in brackets. DELETE FROM tableName WHERE columnName IN ('val1', 'val2', 'val3');
delete from
  yourTableName
where
  yourColumnName NOT IN(
    & lsquo;
yourValue1 & rsquo;
,
& lsquo;
yourValue2 & rsquo;
,
& lsquo;
yourValue3 & rsquo;
,
.........N
);

