815

Tue Oct 12 2021 10:54:56 GMT+0100 (GMT+01:00)

 define a variable in mysql from select

SELECT
  salary INTO @ variable1
FROM
  employee_info
WHERE
  emp_id = 12345678
LIMIT
  1;
SELECT
  salary,
  salary_group INTO @ var1,
  @ var2
FROM
  employee_info
WHERE
  emp_id = 12345678;

