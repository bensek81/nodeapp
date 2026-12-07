498

Tue Oct 12 2021 10:54:25 GMT+0100 (GMT+01:00)

 changing column names in sql query results

--The following example renames the column TerritoryID in the table Sales.SalesTerritory to TerrID in the AdventureWorks database.  EXEC sp_rename 'Sales.SalesTerritory.TerritoryID', 'TerrID', 'COLUMN';
ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";
ALTER TABLE
  table_name CHANGE COLUMN old_name TO new_name;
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
MySQL:
ALTER TABLE
  Customer CHANGE Address Addr char(50);
Oracle:
ALTER TABLE
  Customer RENAME COLUMN Address TO Addr;
SELECT
  data.column AS ` Label `

