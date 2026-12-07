2038

Tue Oct 12 2021 10:57:03 GMT+0100 (GMT+01:00)

 mysql create unique key via alter table

ALTER TABLE
  Persons
ADD
  CONSTRAINT UC_Person UNIQUE (ID, LastName);

