468

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change column name in sql

-- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;
ALTER TABLE
  table_name CHANGE COLUMN old_name TO new_name;
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);
ALTER TABLE
  nom_table RENAME COLUMN colonne_ancien_nom TO colonne_nouveau_nom MySQL:
ALTER TABLE
  Customer CHANGE Address Addr char(50);
Oracle:
ALTER TABLE
  Customer RENAME COLUMN Address TO Addr;

