3418

Tue Oct 12 2021 10:59:23 GMT+0100 (GMT+01:00)

 query to find 2nd largest salary in sql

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
SELECT
  MAX(salary)
FROM
  Employee
WHERE
  Salary NOT IN (
    SELECT
      Max(Salary)
    FROM
      Employee
  );

