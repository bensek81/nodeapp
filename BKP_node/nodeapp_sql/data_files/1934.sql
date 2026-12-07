1934

Tue Oct 12 2021 10:56:51 GMT+0100 (GMT+01:00)

 mysql auto increment after delete

ALTER TABLE
  ` Table Name ` AUTO_INCREMENT = 1;
SET
  @ num: = 0;
UPDATE
  your_table
SET
  id = @ num: = (@ num + 1);
ALTER TABLE
  your_table AUTO_INCREMENT = 1;
set
  @ autoid: = 0;
update
  Table_Name
set
  AutoIncremented_Column = @ autoid: = (@ autoid + 1);
alter table
  Table_Name Auto_Increment = 1;
@ Zenonymous

