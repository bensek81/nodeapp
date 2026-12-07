2327

Tue Oct 12 2021 10:57:32 GMT+0100 (GMT+01:00)

 mysql remove auto increment

ALTER TABLE
  mytable CHANGE my_col my_col INT(10) UNSIGNED NOT NULL
set
  @ autoid: = 0;
update
  Table_Name
set
  AutoIncremented_Column = @ autoid: = (@ autoid + 1);
alter table
  Table_Name Auto_Increment = 1;
@ Zenonymous

