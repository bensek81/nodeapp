4570

Tue Oct 12 2021 11:01:22 GMT+0100 (GMT+01:00)

 unique key in ms sql server

/* To create the Unique Key. Unique Key constraint to enforce uniqueneess of a column i.e. the column  shouldn't allow duplicate values.*/
ALTER TABLE
  Table_Name
ADD
  CONSTRAINT Constraint_Name UNIQUE (Column_Name)

