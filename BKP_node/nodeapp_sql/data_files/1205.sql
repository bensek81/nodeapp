1205

Tue Oct 12 2021 10:55:37 GMT+0100 (GMT+01:00)

 how to add not null constraint in sql

ALTER TABLE
  table_name MODIFY column_name datatype NOT NULL;
By default,
a column can hold NULL
values
.The NOT NULL constraint enforces a column to NOT accept NULL
values
.This enforces a field to always contain a value,
  which means that you cannot insert a new record,
  or
update
  a record without adding a value to this field.Sql NOT NULL in creating a table CREATE TABLE Persons (
    ID int NOT NULL,
    LastName varchar(255) NOT NULL,
    FirstName varchar(255) NOT NULL,
    Age int
  );
ID int(10) NOT NULL;

