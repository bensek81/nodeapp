3894

Tue Oct 12 2021 11:00:12 GMT+0100 (GMT+01:00)

 sql drop table

DROP TABLE table_name;
-- Drop, but no space gain DROP TABLE table_name; -- Really frees space (Oracle) DROP TABLE table_name PURGE;
Deletes a table
from
  a database.Example: Removes the users table.DROP TABLE users;
DROP object object_name Examples: DROP TABLE table_name;
table_name: Name of the table to be deleted.DROP DATABASE database_name;
database_name: Name of the database to be deleted.

