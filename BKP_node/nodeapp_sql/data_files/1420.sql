1420

Tue Oct 12 2021 10:55:58 GMT+0100 (GMT+01:00)

 how to join two tables with alias

SELECT
  NAME AS "Employee Name"
FROM
  PEOPLE;
SELECT
  p.NAME AS "Employee Name",
  s.SALARY AS "Employee Salary"
FROM
  PEOPLE p
  JOIN SALARIES s ON p.ID = s.ID;

