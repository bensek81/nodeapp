853

Tue Oct 12 2021 10:55:00 GMT+0100 (GMT+01:00)

 delete table sql

DROP TABLE table_name;
TRUNCATE TABLE table_name;
DELETE FROM
  table_name
WHERE
  condition;
-- 			Ex. DELETE FROM Customers WHERE CustomerName='Mustafa Mbari';
-- Drop, but no space gain DROP TABLE table_name; -- Really frees space (Oracle) DROP TABLE table_name PURGE;
Deletes a table
from
  a database.Example: Removes the users table.DROP TABLE users;
DELETE FROM
  ` table `
WHERE
  condition

