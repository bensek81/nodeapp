3865

Tue Oct 12 2021 11:00:09 GMT+0100 (GMT+01:00)

 sql delete table

DROP TABLE table_name;
TRUNCATE TABLE table_name;
-- Drop, but no space gain DROP TABLE table_name; -- Really frees space (Oracle) DROP TABLE table_name PURGE;
Deletes a table
from
  a database.Example: Removes the users table.DROP TABLE users;
DELETE FROM
  ` table `
WHERE
  condition

