472

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change column name sql server management studio

--The following example renames the column TerritoryID in the table Sales.SalesTerritory to TerrID in the AdventureWorks database.  EXEC sp_rename 'Sales.SalesTerritory.TerritoryID', 'TerrID', 'COLUMN';
EXEC sp_RENAME 'table_name.old_name',
'new_name',
'COLUMN' EXEC sp_RENAME 'table_name.old_name',
'new name',
'COLUMN'

