929

Tue Oct 12 2021 10:55:08 GMT+0100 (GMT+01:00)

 drop foreign key

ALTER TABLE
  table_name DROP CONSTRAINT fk_name;
-- On Create CREATE TABLE tableName (     ID INT,     SomeEntityID INT,     PRIMARY KEY (ID),     FOREIGN KEY (SomeEntityID)         REFERENCES SomeEntityTable(ID)         ON DELETE CASCADE );  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;     -- Add FK with a specific name  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD CONSTRAINT fk_name   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;
USE AdventureWorks2012;
GO
ALTER TABLE
  dbo.DocExe DROP CONSTRAINT FK_Column_B;
GO ALTER TABLEEmployee DROP FOREIGN KEY FK_EmployeeDept;

