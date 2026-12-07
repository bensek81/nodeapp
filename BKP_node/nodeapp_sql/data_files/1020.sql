1020

Tue Oct 12 2021 10:55:18 GMT+0100 (GMT+01:00)

 find nth highest salary of an employee

# Method 1
SELECT
  salary
FROM
  Employee
ORDER BY
  salary DESC
LIMIT
  N -1, 1 # Method 2
SELECT
  salary
FROM
  Employee AS e1
WHERE
  n -1 = (
    SELECT
      COUNT(DISTINCT, salary)
    FROM
      Employee AS e2
    WHERE
      e2.salary > e1.salary
  )
SELECT
  salary
FROM
  Employee
ORDER BY
  salary DESC
LIMIT
  N -1, 1

