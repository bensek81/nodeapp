1844

Tue Oct 12 2021 10:56:42 GMT+0100 (GMT+01:00)

 modify column name in mysql

ALTER TABLE
  ` members ` CHANGE COLUMN ` full_names ` ` fullname ` varchar(100) NOT NULL;
ALTER TABLE
  your_table_name RENAME COLUMN original_column_name TO new_column_name;
ALTER TABLE
  tableName CHANGE ` oldcolname ` ` newcolname ` datatype(length);
(
  you can remove the backticks if it doesn 't work)
ALTER TABLE tableName CHANGE `oldcolname` `newcolname` datatype(length);
ALTER TABLE `members` ADD COLUMN `credit_card_number` VARCHAR(25);
ALTER TABLE table_name CHANGE old_column_name new_column_name datatype(length);

