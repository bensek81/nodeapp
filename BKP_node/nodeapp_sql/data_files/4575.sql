4575

Tue Oct 12 2021 11:01:22 GMT+0100 (GMT+01:00)

 update and replace mysql

REPLACE(str, find_string, replace_with) # Search,
Update
  & Replace Query
UPDATE
  ` tblname `
SET
  ` description ` = REPLACE(` description `, 'old name', 'New Name')
WHERE
  ` description ` LIKE '%old name%';
The MySQL REPLACE statement is an extension to the SQL Standard.The MySQL REPLACE statement works as follows: Step 1.Insert a new row into the table,
if a duplicate key error occurs.Step 2.If the insertion fails due to a duplicate - key error occurs: Delete the conflicting row that causes the duplicate key error
from
  the table.Insert the new row into the table again.To determine whether the new row that already exists in the table,
  MySQL uses PRIMARY KEY
  or UNIQUE KEY index.If the table does not have one of these indexes,
  the REPLACE works like an INSERT statement.To use the REPLACE statement,
  you need to have at least both INSERT
  and DELETE privileges for the table.Notice that MySQL has the REPLACE string function which is not the REPLACE statement covered in this tutorial.The following illustrates the syntax of the REPLACE statement: REPLACE [ INTO ] table_name(column_list)
VALUES
(value_list);

