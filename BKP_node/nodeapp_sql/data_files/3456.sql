3456

Tue Oct 12 2021 10:59:27 GMT+0100 (GMT+01:00)

 rename column mysql

RENAME TABLE tb1 TO tb2;
RENAME TABLE old_table TO new_table;
ALTER TABLE
  ` members ` CHANGE COLUMN ` full_names ` ` fullname ` varchar(100) NOT NULL;
RENAME TABLE old_table_name TO new_table_name;
or
ALTER TABLE
  old_table_name RENAME TO new_table_name;
or
ALTER TABLE
  old_table_name RENAME new_table_name;
RENAME TABLE old_name TO new_name;
-- or ALTER TABLE old_name RENAME TO new_name;  -- or ALTER TABLE old_name RENAME new_name;
ALTER TABLE
  tableName CHANGE ` oldcolname ` ` newcolname ` datatype(length);
(
  you can remove the backticks if it doesn 't work)

