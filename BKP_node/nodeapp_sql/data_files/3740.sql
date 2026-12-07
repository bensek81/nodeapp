3740

Tue Oct 12 2021 10:59:56 GMT+0100 (GMT+01:00)

 sql alter column

ALTER TABLE
  table_name
ALTER COLUMN
  column_name datatype;
-- Example ALTER TABLE product ALTER COLUMN description VARCHAR(250);
ALTER TABLE
  table_name
ALTER COLUMN
  column_name new_data_type(size);
ALTER TABLE
  nom_table RENAME COLUMN colonne_ancien_nom TO colonne_nouveau_nom
ALTER TABLE
  table_name CHANGE COLUMN column_name column_name datatype;
Changes the data type of a table & rsquo;
s column.Example: In the & lsquo;
users & rsquo;
table,
make the column & lsquo;
incept_date & rsquo;
into a & lsquo;
datetime & rsquo;
type.ALTER TABLE users
ALTER COLUMN
  incept_date datetime;
-- With check if field already exists  IF NOT EXISTS(SELECT 1 FROM sys.columns            WHERE Name = N'Email'           AND Object_ID = Object_ID(N'dbo.Customers')) BEGIN     	ALTER TABLE Customers     ADD Email varchar(255); END

