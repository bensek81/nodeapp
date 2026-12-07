946

Tue Oct 12 2021 10:55:10 GMT+0100 (GMT+01:00)

 drop unique key constraint in sql server

SHOW CREATE TABLE [ tableName ] -- Find the constraintID after CONSTRAINT 'constraintID' ALTER TABLE [tableName] DROP FOREIGN KEY constraintID
/* To Drop Unique Key Constraint*/
ALTER TABLE
  Table_Name DROP CONSTRAINT Constraint_Name example:
alter table
  DropIndex drop index BookId;

