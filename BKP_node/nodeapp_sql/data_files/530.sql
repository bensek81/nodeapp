530

Tue Oct 12 2021 10:54:28 GMT+0100 (GMT+01:00)

 cmd to rename a collumn name in sql

EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME'
ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;

