151

Tue Oct 12 2021 10:53:48 GMT+0100 (GMT+01:00)

 MySQL GROUP BY

SELECT
  c1,
  c2,
...,
  cn,
  aggregate_function(ci)
FROM
  table
WHERE
  where_conditions
GROUP BY
  c1,
  c2,
...,
  cn;
SELECT
  column_name(s)
FROM
  table_name
WHERE
  condition
GROUP BY
  column_name(s)
HAVING
  condition
ORDER BY
  column_name(s);
SELECT
  Manufacturer,
  COUNT(*) AS ModelsCount
FROM
  Products
WHERE
  Price > 30000
GROUP BY
  Manufacturer
ORDER BY
  ModelsCount DESC -- SELECT SUM(<column_name>) FROM <table_name> WHERE <condition> <group by>; SELECT SUM(amount) FROM invoices; SELECT client_name, SUM(amount) FROM invoices GROUP BY client_name;

