3857

Tue Oct 12 2021 11:00:08 GMT+0100 (GMT+01:00)

 sql default

ALTER TABLE
  "name_table" ALTER "name_column"
SET
  DEFAULT value_default;
/ / Sql Server / /
Add
  a table
ALTER TABLE
  clients
ADD
  Points INT DEFAULT 0 / / Edit an existing table
ALTER TABLE
  clients
ADD
  CONSTRAINT points DEFAULT 0 FOR Points Sets a default value for a column;
Example 1 (MySQL): Creates a new table called Products which has a name column with a default value of & lsquo;
Placeholder Name & rsquo;
and an available_
from
  column with a default value of today & rsquo;
s date.CREATE TABLE products (
  id int,
  name varchar(255) DEFAULT 'Placeholder Name',
  available_from date DEFAULT GETDATE()
);
Example 2 (MySQL): The same as above,
but editing an existing table.ALTER TABLE products ALTER name
SET
  DEFAULT 'Placeholder Name',
  ALTER available_from
SET
  DEFAULT GETDATE();
Name Varchar(255) default "Fred"
ALTER TABLE
  PERSON
ADD
  IS_ACTIVE VARCHAR2(1) DEFAULT 'N' NOT NULL

