1385

Tue Oct 12 2021 10:55:54 GMT+0100 (GMT+01:00)

 how to get specific salary in sql

Here is the solution for nth highest salary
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

