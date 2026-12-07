1845

Tue Oct 12 2021 10:56:42 GMT+0100 (GMT+01:00)

 modify column name in sql

EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME' -- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
EXEC sp_RENAME 'table_name.old_name',
'new_name',
'COLUMN'
ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;
ALTER TABLE
  table_name CHANGE COLUMN old_name TO new_name;
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);

