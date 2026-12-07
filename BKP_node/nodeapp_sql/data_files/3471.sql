3471

Tue Oct 12 2021 10:59:29 GMT+0100 (GMT+01:00)

 replace function in sql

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
UPDATE
  tableName
SET
  fieldName = REPLACE(fieldName, 'fromStringValue', 'toStringValue');
# # sql query with replace function # syntax
UPDATE
  tableName
SET
  column_name = REPLACE(column_name, 'fromStringValue', 'toStringValue');
REPLACE function: This function is used to replace the existing characters of all the occurrences.UPDATE employees
SET
  phone_number = REPLACE(phone_number, '.', '-');
Code language: SQL (Structured Query Language) (sql)

