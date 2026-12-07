357

Tue Oct 12 2021 10:54:10 GMT+0100 (GMT+01:00)

 alter table mysql

ALTER TABLE
  ` TABLE_NAME `
ADD
  ` COLUMN_NAME ` VARCHAR(50) NULL AFTER ` COLUMN_NAME_AFTER `;
ALTER TABLE
  table
ADD
  COLUMN column VARCHAR (255) NOT NULL AFTER column;
ALTER TABLE
  table_name
ADD
  [ COLUMN ] column_name column_definition [ FIRST | AFTER existing_column ];
ALTER TABLE
  table
ADD
  [ COLUMN ] column_name column_definition [ FIRST | AFTER existing_column ];
ALTER TABLE
  contacts
ADD
  last_name varchar(40) NOT NULL AFTER contact_id,
ADD
  first_name varchar(35) NULL AFTER last_name;
ALTER TABLE
  ` employees ` CHANGE ` emp_id ` ` emp_id ` int(11) NULL;

