3477

Tue Oct 12 2021 10:59:29 GMT+0100 (GMT+01:00)

 replace string value in sql

UPDATE
  employees
SET
  phone_number = REPLACE(phone_number, '.', '-');
UPDATE
  tableName
SET
  fieldName = REPLACE(fieldName, 'fromStringValue', 'toStringValue');

