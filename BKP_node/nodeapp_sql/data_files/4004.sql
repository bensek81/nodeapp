4004

Tue Oct 12 2021 11:00:23 GMT+0100 (GMT+01:00)

 sql min and max in same query

SELECT
  MIN(salary),
  MAX(salary)
FROM
  employees;
SELECT
  team,
  MIN(salary),
  MAX(salary)
FROM
  employees
GROUP BY
  team;

