470

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change column name mysql command line

ALTER TABLE
  ` members ` CHANGE COLUMN ` full_names ` ` fullname ` varchar(100) NOT NULL;
ALTER TABLE
  tableName CHANGE ` oldcolname ` ` newcolname ` datatype(length);
ALTER TABLE
  ` members `
ADD
  COLUMN ` credit_card_number ` VARCHAR(25);
ALTER TABLE
  table_name CHANGE old_column_name new_column_name datatype(length);
alter table
  product change price price_kg float;

