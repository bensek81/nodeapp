1831

Tue Oct 12 2021 10:56:41 GMT+0100 (GMT+01:00)

 min salary in sql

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

