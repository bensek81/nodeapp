3860

Tue Oct 12 2021 11:00:09 GMT+0100 (GMT+01:00)

 sql delete column

ALTER TABLE
  ` claims_user_settings ` DROP COLUMN ` super_user `;
ALTER TABLE
  "table_name" DROP "column_name";
ALTER TABLE
  tableName DROP COLUMN columnName;
ALTER TABLE
  tableName DROP columnName;
UPDATE
  TableName
SET
  ColumnName = NULL Deletes a column
from
  a table.Example: Removes the first_name column
from
  the users table.ALTER TABLE users DROP COLUMN first_name

