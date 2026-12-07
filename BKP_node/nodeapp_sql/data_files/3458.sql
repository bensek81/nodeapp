3458

Tue Oct 12 2021 10:59:27 GMT+0100 (GMT+01:00)

 rename column sql

--The following example renames the column TerritoryID in the table Sales.SalesTerritory to TerrID in the AdventureWorks database.  EXEC sp_rename 'Sales.SalesTerritory.TerritoryID', 'TerrID', 'COLUMN';
ALTER TABLE
  STUDENTS RENAME TO ARTISTS;
EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME' -- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
EXEC sp_RENAME 'table_name.old_name',
'new_name',
'COLUMN'
ALTER TABLE
  nom_table RENAME COLUMN colonne_ancien_nom TO colonne_nouveau_nom

