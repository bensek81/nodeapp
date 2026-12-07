359

Tue Oct 12 2021 10:54:10 GMT+0100 (GMT+01:00)

 alter table name sql

ALTER TABLE
  STUDENTS RENAME TO ARTISTS;
ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);
-- Microsoft SQL style EXEC sp_rename 'TableOldName', 'TableNewName';
MySQL:
ALTER TABLE
  Customer CHANGE Address Addr char(50);
Oracle:
ALTER TABLE
  Customer RENAME COLUMN Address TO Addr;
ALTER TABLE
  ` db_name `.` table_name ` CHANGE ` current_column_name ` ` new_column_name ` datatype(size) NOT NULL COMMENT '';

