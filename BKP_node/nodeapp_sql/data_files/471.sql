471

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change column name sql

--The following example renames the column TerritoryID in the table Sales.SalesTerritory to TerrID in the AdventureWorks database.  EXEC sp_rename 'Sales.SalesTerritory.TerritoryID', 'TerrID', 'COLUMN';
ALTER TABLE
  table_name
ALTER COLUMN
  column_name new_data_type(size);
ALTER TABLE
  dbo.doc_exa
ADD
  column_b VARCHAR(20) NULL,
  column_c INT NULL;
EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME' -- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
ALTER TABLE
  ` db_name `.` table_name ` CHANGE ` current_column_name ` ` new_column_name ` datatype(size) NOT NULL COMMENT '';

