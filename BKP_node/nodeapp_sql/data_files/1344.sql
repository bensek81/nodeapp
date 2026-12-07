1344

Tue Oct 12 2021 10:55:50 GMT+0100 (GMT+01:00)

 how to find average in sql

/*COUNT(column_name) will return the number of rows from the column  that are not NULL*/
SELECT
  COUNT(column_name)
FROM
  table_name;
/*COUNT(*) will return the number of rows from the table*/
SELECT
  COUNT(*)
FROM
  table_name;
SELECT
  AVG(column_name)
FROM
  table_name
WHERE
  condition;
/*AVG() is an aggregate function that returns the     average value for a numeric column*/
SELECT
  AVG(column_name)
FROM
  table_name;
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
SELECT
  FIRST_NAME
FROM
  EMPLOYEES
WHERE
  SALARY > (
    SELECT
      AVG(SALARY)
    FROM
      EMPLOYEES
  );

