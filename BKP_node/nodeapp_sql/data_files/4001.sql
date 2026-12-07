4001

Tue Oct 12 2021 11:00:22 GMT+0100 (GMT+01:00)

 sql max value in column

SELECT
  MAX(< numeric column >)
FROM
  < table >;
SELECT
  MAX(< numeric column >)
FROM
  < table >
GROUP BY
  < other column >;
SELECT
  MAX(salary)
FROM
  employees;
SELECT
  id,
  MAX(salary)
FROM
  employees
GROUP BY
  id;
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
ALTER TABLE
  dbo.mytable
ADD
  CONSTRAINT CK_HAPPINESS_MAX CHECK (PokemonHappiness <= 10000)

