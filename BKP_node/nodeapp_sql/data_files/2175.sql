2175

Tue Oct 12 2021 10:57:17 GMT+0100 (GMT+01:00)

 mysql get nth highest

CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT BEGIN
SET
  N = N -1;
RETURN (
  #
  Where
    Salary is your column name
    and Employee your table
  SELECT
    DISTINCT(Salary)
  FROM
    Employee
  ORDER BY
    Salary DESC
  LIMIT
    N, 1
);
END

