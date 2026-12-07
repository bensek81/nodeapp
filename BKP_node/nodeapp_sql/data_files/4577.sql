4577

Tue Oct 12 2021 11:01:22 GMT+0100 (GMT+01:00)

 update column data type postgres

ALTER TABLE
  assets
ALTER COLUMN
  name TYPE VARCHAR;
ALTER TABLE
  table_name
ALTER COLUMN
  column_name [
SET
  DATA ] TYPE new_data_type;

