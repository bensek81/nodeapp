4527

Tue Oct 12 2021 11:01:17 GMT+0100 (GMT+01:00)

 truncate table sqlite

The TRUNCATE TABLE statement is used to remove all records
from
  a table.SQLite does not have an explicit TRUNCATE TABLE command like other databases.Instead,
  it has added a TRUNCATE optimizer to the DELETE statement.To truncate a table in SQLite,
  you just need to execute a DELETE statement without a
WHERE
  clause.The TRUNCATE optimizer handles the rest.Let 's explain.  Normally, when you execute a DELETE statement, the database must visit each row in the table to perform the deletion. In SQLite, when you execute a DELETE statement without a WHERE clause, the TRUNCATE optimizer is run instead of the normal delete behavior. The TRUNCATE optimizer removes all data from the table without the need to visit each row in the table. This is much faster than a normal delete operation.
DELETE FROM suppliers;

