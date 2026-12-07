3550

Tue Oct 12 2021 10:59:37 GMT+0100 (GMT+01:00)

 second highest salary in sql

Both options you find max as a subset
and then exclude
from
  main
select
  sql >
SELECT
  MAX(col)
FROM
  table
WHERE
  col < (
    SELECT
      MAX(col)
    FROM
      table
  );
sql >
SELECT
  MAX(col)
FROM
  table
WHERE
  col NOT IN (
    SELECT
      MAX(col)
    FROM
      table
  );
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
/* sql 2nd highest salary employee */
select
  sal,
  ename
from
  emp
where
  sal = (
    select
      max(sal)
    from
      emp
    where
      sal < (
        select
          max(sal)
        from
          emp
      )
  ) ----------------------------------------------- option 2 select * from  (     select ename, sal, dense_rank() over(order by sal desc) rank     from emp ) where rank =2;

