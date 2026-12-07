3615

Tue Oct 12 2021 10:59:43 GMT+0100 (GMT+01:00)

 select top 10 rows in sql

SELECT
  TOP 10 *
FROM
  Customers;
syntax - >
SELECT
  column_name(s)
FROM
  table_name
WHERE
  ROWNUM <= number / / / / example / / /
SELECT
  *
FROM
  Persons
WHERE
  ROWNUM <= 5 In MySQL,
  top 50 rows are displayed by using this following query:
SELECT
  *
FROM
LIMIT
  0, 50;

