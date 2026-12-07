4150

Tue Oct 12 2021 11:00:37 GMT+0100 (GMT+01:00)

 sql select whole row max column

SELECT
  t1.*
FROM
  employees t1
  INNER JOIN (
    SELECT
      id,
      max(salary) AS salary
    FROM
      employees
    GROUP BY
      id
  ) t2 ON t1.id = t2.id
  AND t1.salary = t2.salary;

