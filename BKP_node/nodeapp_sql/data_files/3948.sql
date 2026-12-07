3948

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql if statement in where clause multiple values

SELECT
  CASE
    col1
    WHEN 'agree' THEN 'Ok'
    WHEN 'disagree' THEN 'Ko'
    ELSE CASE
      WHEN col2 >= 1 THEN 'Ko'
      ELSE 'Maybe'
    END
  END AS my_result
FROM
  table_name;
SELECT
  *
FROM
  suppliers
WHERE
  (
    state = 'California'
    AND supplier_id <> 900
  )
  OR (supplier_id = 100);
SQL >
SELECT
  ID,
  NAME,
  SALARY
FROM
  CUSTOMERS
WHERE
  SALARY > 2000
  OR age < 25;
+ ----+----------+----------+ | ID | NAME     | SALARY   | +----+----------+----------+ |  3 | kaushik  |  2000.00 | |  4 | Chaitali |  6500.00 | |  5 | Hardik   |  8500.00 | |  6 | Komal    |  4500.00 | |  7 | Muffy    | 10000.00 | +----+----------+----------+

