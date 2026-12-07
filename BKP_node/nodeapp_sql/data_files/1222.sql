1222

Tue Oct 12 2021 10:55:38 GMT+0100 (GMT+01:00)

 how to change column name in sql

--The following example renames the column TerritoryID in the table Sales.SalesTerritory to TerrID in the AdventureWorks database.  EXEC sp_rename 'Sales.SalesTerritory.TerritoryID', 'TerrID', 'COLUMN';
EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME' EXEC sp_RENAME 'table_name.old_name',
'new_name',
'COLUMN'
ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";
ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;
ALTER TABLE
  Student RENAME COLUMN NAME TO FIRST_NAME;
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);

