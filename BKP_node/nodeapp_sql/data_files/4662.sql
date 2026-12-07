4662

Tue Oct 12 2021 11:01:30 GMT+0100 (GMT+01:00)

 what is auto increment in sql

CREATE TABLE Persons (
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
CREATE TABLE table_name (
  id INT NOT NULL IDENTITY(1, 1),
  name NVARCHAR (100) NULL,
  school NVARCHAR (100) NULL,
  PRIMARY KEY (ID)
);
Autoincrement keyword allows the user to create a unique number to get generated whenever a new record is inserted into the table.This keyword is usually required whenever PRIMARY KEY in SQL is used.INSERT INTO Persons (Personid, FirstName, LastName)
VALUES
  (seq_person.nextval, 'Lars', 'Monsen');

