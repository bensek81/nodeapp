4163

Tue Oct 12 2021 11:00:39 GMT+0100 (GMT+01:00)

 sql server add unique constraint

-- Add a Unique constraint and deifine the constraint name ALTER TABLE TableName ADD	CONSTRAINT TableName_ColumnName_Unique UNIQUE (ColumnName)
ALTER TABLE
  Persons
ADD
  UNIQUE (ID);

