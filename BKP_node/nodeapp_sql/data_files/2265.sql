2265

Tue Oct 12 2021 10:57:25 GMT+0100 (GMT+01:00)

 mysql min value row

SELECT
  t1.*
FROM
  employees t1
  INNER JOIN (
    SELECT
      id,
      min(salary) AS salary
    FROM
      employees
    GROUP BY
      id
  ) t2 ON t1.id = t2.id
  AND t1.salary = t2.salary;

