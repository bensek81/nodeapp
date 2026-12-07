4445

Tue Oct 12 2021 11:01:09 GMT+0100 (GMT+01:00)

 stuff and replace in sql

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
  tableName
SET
  fieldName = REPLACE(fieldName, 'fromStringValue', 'toStringValue');
STUFF Function: This function is used to overwrite existing character
or inserts a string into another string.REPLACE function: This function is used to replace the existing characters of all the occurrences.

