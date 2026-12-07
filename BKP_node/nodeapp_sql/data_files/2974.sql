2974

Tue Oct 12 2021 10:58:38 GMT+0100 (GMT+01:00)

 oracle sql select into variable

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

