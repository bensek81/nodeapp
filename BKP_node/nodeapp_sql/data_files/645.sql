645

Tue Oct 12 2021 10:54:39 GMT+0100 (GMT+01:00)

 create a unqie constraint mysql

ALTER TABLE
  contacts
ADD
  CONSTRAINT contacts_unique UNIQUE (reference_number);
ALTER TABLE
  contacts
ADD
  CONSTRAINT contact_name_unique UNIQUE (last_name, first_name);

