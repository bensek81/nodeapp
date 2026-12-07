2261

Tue Oct 12 2021 10:57:25 GMT+0100 (GMT+01:00)

 mysql max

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
USE world;
SELECT
  MAX(Population) AS 'Maximum Value'
FROM
  City
WHERE
  CountryCode = 'THA';

