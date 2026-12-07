4084

Tue Oct 12 2021 11:00:31 GMT+0100 (GMT+01:00)

 sql remove column from table

ALTER TABLE
  "table_name" DROP "column_name";
ALTER TABLE
  table_name DROP COLUMN column_name;
ALTER TABLE
  tableName DROP columnName;
ALTER TABLE
  my_schema.my_table DROP COLUMN my_column;
Deletes a column
from
  a table.Example: Removes the first_name column
from
  the users table.ALTER TABLE users DROP COLUMN first_name

