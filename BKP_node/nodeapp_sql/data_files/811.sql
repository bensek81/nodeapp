811

Tue Oct 12 2021 10:54:56 GMT+0100 (GMT+01:00)

 default number in sql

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

