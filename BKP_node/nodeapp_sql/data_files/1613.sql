1613

Tue Oct 12 2021 10:56:20 GMT+0100 (GMT+01:00)

 initialized foreign key in sql

CREATE TABLE Orders (
  OrderID int NOT NULL,
  OrderNumber int NOT NULL,
  PersonID int,
  PRIMARY KEY (OrderID),
  FOREIGN KEY (PersonID) REFERENCES Persons(PersonID)
);

