610

Tue Oct 12 2021 10:54:36 GMT+0100 (GMT+01:00)

 copy one column data to another in sql

UPDATE
  table
SET
  columnB = columnA;
# copy one column data to another in sql Syntax
UPDATE
  ` table `
SET
  new_column_name = old_column_name;
Example
UPDATE
  ` toppers `
SET
  tpicx = tpic;
UPDATE
  table_name
SET
  destination_column_name = orig_column_name
WHERE
  condition_if_necessary

