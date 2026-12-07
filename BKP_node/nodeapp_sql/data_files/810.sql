810

Tue Oct 12 2021 10:54:56 GMT+0100 (GMT+01:00)

 default constraint in ms sql

/*Alter an existing column to add a default constraint*/
ALTER TABLE
  (Table_Name)
ADD
  CONSTRAINT (Constraint_Name) DEFAULT (Default_Value) FOR (Existing_Column_Name)
  /*Adding a New Column, with default value to an existing table*/
ALTER TABLE
  (Table_Name)
ADD
  (Column_Name)(Data_Type) (Null / NOT NULL) CONSTRAINT (Constraint_Name) DEFAULT (Default_Value)

