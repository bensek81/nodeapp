1513

Tue Oct 12 2021 10:56:10 GMT+0100 (GMT+01:00)

 how to store select query result in variable in oracle

SELECT
  NAME,
  ADDRESS,
  PHONE INTO v_employee_name,
  v_employee_address,
  v_employee_phone_number
FROM
  EMPLOYEE
WHERE
  EMPLOYYE_ID = 6;

