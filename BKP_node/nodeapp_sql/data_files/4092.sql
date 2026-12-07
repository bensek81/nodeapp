4092

Tue Oct 12 2021 11:00:32 GMT+0100 (GMT+01:00)

 sql rename column in select

EXEC SP_RENAME 'TABLE_NAME.OLD_COLUMN_NAME',
'NEW_COLUMN_NAME' -- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;
SELECT
  NAME AS "Employee Name"
FROM
  PEOPLE;
SELECT
  p.NAME AS "Employee Name",
  s.SALARY AS "Employee Salary"
FROM
  PEOPLE p
  JOIN SALARIES s ON p.ID = s.ID;
EXEC sp_rename 'Sales.SalesTerritory.TerritoryID',
'TerrID',
'COLUMN';
SELECT
  data.column AS ` Label `

