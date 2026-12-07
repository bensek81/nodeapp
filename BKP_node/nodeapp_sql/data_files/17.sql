17

Tue Oct 12 2021 10:53:34 GMT+0100 (GMT+01:00)

 3rd highest salary in sql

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
  salary Here is the solution for nth highest salary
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
Here is the solution for 3rd highest salary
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
  SALARY_RANK = 3;
SELECT
  ename,
  sal
from
  Employee e1
where
  N -1 = (
    SELECT
      COUNT(DISTINCT sal)
    from
      Employee e2
    where
      e2.sal > e1.sal
  )
SELECT
  salary
FROM
  Employee
ORDER BY
  salary DESC
LIMIT
  N -1, 1

