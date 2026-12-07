484

Tue Oct 12 2021 10:54:23 GMT+0100 (GMT+01:00)

 change name of colum in sql table

EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME'
ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";

