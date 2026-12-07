466

Tue Oct 12 2021 10:54:21 GMT+0100 (GMT+01:00)

 change column in mysql

ALTER TABLE
  your_table_name RENAME COLUMN original_column_name TO new_column_name;
ALTER TABLE
  table_name
ADD
  [ COLUMN ] column_name column_definition [ FIRST | AFTER existing_column ];
ALTER TABLE
  tableName CHANGE ` oldcolname ` ` newcolname ` datatype(length);
(
  you can remove the backticks if it doesn 't work)
ALTER TABLE tableName CHANGE `oldcolname` `newcolname` datatype(length);
ALTER TABLE table   ADD [COLUMN] column_name column_definition   [FIRST|AFTER existing_column];
#Alter is used #alter table TableName change CurrentColumnName NewColumnName Specification(size); alter table TableName change name firstname varchar(30);

