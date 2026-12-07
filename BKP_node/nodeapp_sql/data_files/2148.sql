2148

Tue Oct 12 2021 10:57:14 GMT+0100 (GMT+01:00)

 mysql foreign key constraints

ALTER TABLE
  Orders
ADD
  CONSTRAINT FK_PersonOrder FOREIGN KEY (PersonID) REFERENCES Persons(PersonID);

