1018

Tue Oct 12 2021 10:55:18 GMT+0100 (GMT+01:00)

 find lowest number in sql

SELECT
  first_name,
  last_name,
  salary,
  job_id
FROM
  employees
WHERE
  salary = (
    SELECT
      MIN(salary)
    FROM
      employees
  );

