1216

Tue Oct 12 2021 10:55:38 GMT+0100 (GMT+01:00)

 how to auto increment in sql

Alter table
  table_name modify column_name datatype(length) AUTO_INCREMENT PRIMARY KEY CREATE TABLE Persons (
    Personid int NOT NULL AUTO_INCREMENT,
    LastName varchar(255) NOT NULL,
    FirstName varchar(255),
    Age int,
    PRIMARY KEY (Personid)
  );
INSERT INTO
  Persons (FirstName, LastName)
VALUES
  ('Lars', 'Monsen');

