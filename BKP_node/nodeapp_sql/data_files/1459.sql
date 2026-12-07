1459

Tue Oct 12 2021 10:56:03 GMT+0100 (GMT+01:00)

 how to rename columns in sql server

--The following example renames the column TerritoryID in the table Sales.SalesTerritory to TerrID in the AdventureWorks database.  EXEC sp_rename 'Sales.SalesTerritory.TerritoryID', 'TerrID', 'COLUMN';
ALTER TABLE
  STUDENTS RENAME TO ARTISTS;
EXEC sp_rename 'Sales.SalesTerritory.TerritoryID',
'TerrID',
'COLUMN';
ALTER TABLE
  ` db_name `.` table_name ` CHANGE ` current_column_name ` ` new_column_name ` datatype(size) NOT NULL COMMENT '';

