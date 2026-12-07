4093

Tue Oct 12 2021 11:00:32 GMT+0100 (GMT+01:00)

 sql replace character in string in all records

UPDATE
  employees
SET
  phone_number = REPLACE(phone_number, '.', '-');

