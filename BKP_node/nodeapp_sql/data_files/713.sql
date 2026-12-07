713

Tue Oct 12 2021 10:54:46 GMT+0100 (GMT+01:00)

 create table split string function in sql server

SELECT
  first_name,
  last_name,
  value phone
FROM
  sales.contacts CROSS APPLY STRING_SPLIT(phones, ',');

