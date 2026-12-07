3225

Tue Oct 12 2021 10:59:03 GMT+0100 (GMT+01:00)

 postgresql certain first 4 characters in string

SELECT
  employee_id,
  first_name,
  substring(first_name, 1, 4)
FROM
  employees;

