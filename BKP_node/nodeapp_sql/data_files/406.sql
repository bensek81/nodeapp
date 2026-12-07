406

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 average salary in sql

SELECT
  FIRST_NAME
FROM
  EMPLOYEES
WHERE
  SALARY = (
    SELECT
      AVG(SALARY)
    FROM
      EMPLOYEES
  );
SELECT
  FIRST_NAME,
  LAST_NAME
FROM
  EMPLOYEES
WHERE
  SALARY > (
    SELECT
      AVG(SALARY)
    FROM
      EMPLOYEES
  );
SELECT
  first_name,
  salary
FROM
  employees
WHERE
  salary <= (
    SELECT
      AVG(salary)
    FROM
      employees
  );

