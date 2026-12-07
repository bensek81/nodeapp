1781

Tue Oct 12 2021 10:56:36 GMT+0100 (GMT+01:00)

 lowest salary in sql

SELECT
  TOP 1 salary
FROM
  (
    SELECT
      DISTINCT TOP N salary
    FROM
      # Employee
    ORDER BY
      salary DESC
  ) AS temp
ORDER BY
  salary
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
SELECT
  MAX(SALARY) 'SECOND_MAX'
FROM
  EMPLOYEES
WHERE
  SALARY <> (
    SELECT
      MAX(SALARY)
    FROM
      EMPLOYEES
  );
OR Here is the solution for nth highest salary
from
  employees table
SELECT
  FIRST_NAME,
  SALARY
FROM
  (
    SELECT
      FIRST_NAME,
      SALARY,
      DENSE_RANK() OVER (
        ORDER BY
          SALARY DESC
      ) AS SALARY_RANK
    FROM
      EMPLOYEES
  )
WHERE
  SALARY_RANK = n;
SELECT
  FIRST_NAME
FROM
  EMPLOYEES
WHERE
  SALARY = (
    SELECT
      MIN(SALARY)
    FROM
      EMPLOYEES
  );
SELECT
  salary
FROM
  Employee
ORDER BY
  salary DESC
LIMIT
  N -1, 1

