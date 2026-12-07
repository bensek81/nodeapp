3772

Tue Oct 12 2021 10:59:59 GMT+0100 (GMT+01:00)

 sql change table name

ALTER TABLE
  STUDENTS RENAME TO ARTISTS;
USE AdventureWorks2012;
GO EXEC sp_rename 'Sales.SalesTerritory',
'SalesTerr';
ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";
ALTER TABLE
  table_name CHANGE COLUMN old_name TO new_name;
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);
ALTER TABLE
  exampletable RENAME TO new_table_name;

