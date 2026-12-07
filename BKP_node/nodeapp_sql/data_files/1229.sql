1229

Tue Oct 12 2021 10:55:39 GMT+0100 (GMT+01:00)

 how to change the column name in sql

EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME'
ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";
ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;
ALTER TABLE
  table_name CHANGE COLUMN old_name TO new_name;
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);
-- Microsoft SQL style EXEC sp_rename 'TableOldName', 'TableNewName';

