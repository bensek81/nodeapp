1307

Tue Oct 12 2021 10:55:47 GMT+0100 (GMT+01:00)

 how to delete a table in mysql

DROP TABLE table_name;
DELETE FROM
  ` table_name ` [
WHERE
  condition ];
-- 'DROP TABLE' followed by the name of the table you would like -- to drop. DROP TABLE `test_table`;
DROP TABLE tablename;
delete table query DROP TABLE < table name;
e.g.DROP TABLE students;
To remove existing tables,
you use the MySQL DROP TABLE statement.Here is the basic syntax of the DROP TABLE statement: DROP [ TEMPORARY ] TABLE [ IF EXISTS ] table_name [,
table_name ]...[ RESTRICT | CASCADE ] The DROP TABLE statement removes a table
and its data permanently
from
  the database.In MySQL,
  you can also remove multiple tables using a single DROP TABLE statement,
  each table is separated by a comma (,).The TEMPORARY option allows you to remove temporary tables only.It ensures that you do not accidentally remove non - temporary tables.The IF EXISTS option conditionally drop a table only if it exists.If you drop a non - existing table with the IF EXISTS option,
  MySQL generates a NOTE,
  which can be retrieved using the SHOW WARNINGS statement.Note that the DROP TABLE statement only drops tables.It doesn & rsquo;
t remove specific user privileges associated with the tables.Therefore,
if you create a table with the same name as the dropped one,
MySQL will apply the existing privileges to the new table,
which may pose a security risk.The RESTRICT
and CASCADE options are reserved for the future versions of MySQL.

