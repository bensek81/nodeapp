289

Tue Oct 12 2021 10:54:02 GMT+0100 (GMT+01:00)

 add constraint sql

ALTER TABLE
  Persons
ADD
  CONSTRAINT PK_Person PRIMARY KEY (ID, LastName);

