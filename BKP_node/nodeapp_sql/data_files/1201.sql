1201

Tue Oct 12 2021 10:55:36 GMT+0100 (GMT+01:00)

 how to add default constraint in mysql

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
  CONSTRAINT points DEFAULT 0 FOR Points Name Varchar(255) default "Fred"

