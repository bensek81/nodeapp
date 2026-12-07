361

Tue Oct 12 2021 10:54:10 GMT+0100 (GMT+01:00)

 alter table query sql server change column

ALTER TABLE
  table_name
ALTER COLUMN
  column_name new_data_type(size);
ALTER TABLE
  table_name
ALTER COLUMN
  column_name column_type;
ALTER TABLE
  employees
ALTER COLUMN
  last_name VARCHAR(75) NOT NULL;
sp_rename 'table_name.old_column_name',
'new_column_name',
'COLUMN';
ALTER TABLE
  table_name DROP COLUMN column_name;
sp_rename 'employees.last_name',
'lname',
'COLUMN';

