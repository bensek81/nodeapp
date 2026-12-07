1829

Tue Oct 12 2021 10:56:41 GMT+0100 (GMT+01:00)

 min max sql group by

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

