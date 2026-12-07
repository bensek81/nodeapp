1932

Tue Oct 12 2021 10:56:51 GMT+0100 (GMT+01:00)

 mysql alter table set column unique

ALTER TABLE
  mytbl
ADD
  UNIQUE (columnName);
ALTER TABLE
  contacts
ADD
  CONSTRAINT contacts_unique UNIQUE (reference_number);

