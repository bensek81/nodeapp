4393

Tue Oct 12 2021 11:01:03 GMT+0100 (GMT+01:00)

 sqlite rename table

ALTER TABLE
  table_name RENAME TO new_table_name;
-- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
ALTER TABLE
  my_table TO new_name;
ALTER TABLE
  employees
ADD
  status VARCHAR;
ALTER TABLE
  existing_table RENAME TO new_table;

