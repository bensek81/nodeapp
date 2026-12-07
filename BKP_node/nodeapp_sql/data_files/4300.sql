4300

Tue Oct 12 2021 11:00:52 GMT+0100 (GMT+01:00)

 sql table alias join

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

