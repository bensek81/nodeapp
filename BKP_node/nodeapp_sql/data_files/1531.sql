1531

Tue Oct 12 2021 10:56:11 GMT+0100 (GMT+01:00)

 how to update column name in psql

ALTER TABLE
  table_name RENAME COLUMN old_name TO new_name;
ALTER TABLE
  order_details RENAME TO order_information;
ALTER TABLE
  order_details DROP COLUMN notes;

