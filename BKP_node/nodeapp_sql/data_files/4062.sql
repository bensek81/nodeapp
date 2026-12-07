4062

Tue Oct 12 2021 11:00:28 GMT+0100 (GMT+01:00)

 sql query interview questions githu

SELECT
  e.name AS 'Employee Name',
  e2.name AS 'Boss',
  e.salary AS 'Employee salary',
  e2.salary AS 'Boss salary'
FROM
  employees e
  JOIN employees e2 ON e.boss_id = e2.employee_id
WHERE
  e2.salary < e.salary;

