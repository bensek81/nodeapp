4165

Tue Oct 12 2021 11:00:39 GMT+0100 (GMT+01:00)

 sql server alter column

ALTER TABLE
  table_name
ALTER COLUMN
  column_name datatype;
-- Example ALTER TABLE product ALTER COLUMN description VARCHAR(250);
ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  table_name
ALTER COLUMN
  column_name new_data_type(size);
ALTER TABLE
  dbo.doc_exa
ADD
  column_b VARCHAR(20) NULL,
  column_c INT NULL;
ALTER TABLE
  table_name
ALTER COLUMN
  column_name column_type;
ALTER TABLE
  ` Table Name ` MODIFY COLUMN ` Column Name ` Datatype(Size);

