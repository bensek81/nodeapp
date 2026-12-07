1378

Tue Oct 12 2021 10:55:54 GMT+0100 (GMT+01:00)

 how to get max salary in each department in sql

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
  MAX(SALARY)
FROM
  EMPLOYEES
UNION
SELECT
  MIN(SALARY)
FROM
  EMPLOYEES;
--Find out the name of top earner in each departments --Output has Name, Department name and max salary of the department  SELECT E.FIRST_NAME , D.DEPARTMENT_NAME, E.SALARY FROM EMPLOYEES E JOIN DEPARTMENTS D ON E.DEPARTMENT_ID = D.DEPARTMENT_ID WHERE SALARY IN(SELECT MAX(E.SALARY) FROM EMPLOYEES E JOIN DEPARTMENTS D ON E.DEPARTMENT_ID = D.DEPARTMENT_ID GROUP BY DEPARTMENT_NAME);
SELECT
  firstname,
  MAX(salary)
FROM
  department d
  LEFT OUTER JOIN employee e ON (d.department_id = e.department_id)
GROUP BY
  department_id;

