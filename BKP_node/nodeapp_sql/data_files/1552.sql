1552

Tue Oct 12 2021 10:56:13 GMT+0100 (GMT+01:00)

 id increment ms sql server

CREATE TABLE Persons (
  Personid int IDENTITY(1, 1) PRIMARY KEY,
  LastName varchar(255) NOT NULL,
  FirstName varchar(255),
  Age int
);

