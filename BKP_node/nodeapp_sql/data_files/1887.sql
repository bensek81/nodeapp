1887

Tue Oct 12 2021 10:56:47 GMT+0100 (GMT+01:00)

 multiple where condition in sql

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
SELECT
  items.*
FROM
  items i,
  meta_data m1,
  meta_data m2
WHERE
  i.item_id = m1.item_id
  and i.item_id = m2.item_id
  AND m1.meta_key = 'lat'
  AND m1.meta_value >= 55
  AND m1.meta_value <= 65
  AND m2.meta_key = 'lng'
  AND m2.meta_value >= 20
  AND m2.meta_value <= 30 SQL >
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

