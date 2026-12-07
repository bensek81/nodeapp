4077

Tue Oct 12 2021 11:00:30 GMT+0100 (GMT+01:00)

 sql query with replace function

# # sql query with replace function # syntax
UPDATE
  tableName
SET
  column_name = REPLACE(column_name, 'fromStringValue', 'toStringValue');
# Example
Update
  tbl_employee
Set
  designation = REPLACE(designation, 'SEO', 'Developer');
UPDATE
  employees
SET
  phone_number = REPLACE(phone_number, '.', '-');

