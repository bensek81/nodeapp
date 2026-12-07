469

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change column name mysql

ALTER TABLE
  ` members ` CHANGE COLUMN ` full_names ` ` fullname ` varchar(100) NOT NULL;
RENAME TABLE old_name TO new_name;
-- or ALTER TABLE old_name RENAME TO new_name;  -- or ALTER TABLE old_name RENAME new_name;
ALTER TABLE
  your_table_name RENAME COLUMN original_column_name TO new_column_name;
ALTER TABLE
  tableName CHANGE ` oldcolname ` ` newcolname ` datatype(length);
(
  you can remove the backticks if it doesn 't work)
ALTER TABLE tableName CHANGE `oldcolname` `newcolname` datatype(length);
ALTER TABLE `members` ADD COLUMN `credit_card_number` VARCHAR(25);

