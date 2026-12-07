288

Tue Oct 12 2021 10:54:02 GMT+0100 (GMT+01:00)

 add constraint fk

ALTER TABLE
  Orders
ADD
  CONSTRAINT FK_PersonOrder FOREIGN KEY (PersonID) REFERENCES Persons(PersonID);

