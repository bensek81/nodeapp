4565

Tue Oct 12 2021 11:01:21 GMT+0100 (GMT+01:00)

 union all in mysql

SELECT
  supplier_id,
  supplier_name
FROM
  suppliers
WHERE
  supplier_id <= 500
UNION
SELECT
  company_id,
  company_name
FROM
  companies
WHERE
  company_name = 'Apple'
ORDER BY
  2;
SELECT
  expression1,
  expression2,
...expression_n
FROM
  tables [
WHERE
  conditions ]
UNION ALL
SELECT
  expression1,
  expression2,
...expression_n
FROM
  tables [
WHERE
  conditions ];
SELECT
  City
FROM
  Customers
UNION ALL
SELECT
  City
FROM
  Suppliers
ORDER BY
  City;

