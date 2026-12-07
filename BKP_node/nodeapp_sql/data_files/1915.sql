1915

Tue Oct 12 2021 10:56:49 GMT+0100 (GMT+01:00)

 mysql add columns

ALTER TABLE
  vendors
ADD
  COLUMN phone VARCHAR(15) AFTER name;
-- ALTER TABLE tbl_name ADD COLUMN column_name column_definition  --		[FIRST|AFTER existing_column]; ALTER TABLE office ADD COLUMN phone VARCHAR(200) DEFAULT '000' AFTER name; ALTER TABLE office ADD COLUMN flag INT(1) FIRST; ALTER TABLE office ADD COLUMN last_col INT(2);	-- Last column is default position -- &darr; Test it (Fiddle)
ALTER TABLE
  table
ADD
  [ COLUMN ] column_name_1 column_1_definition [ FIRST | AFTER existing_column ],
ADD
  [ COLUMN ] column_name_2 column_2_definition [ FIRST | AFTER existing_column ],
...;

