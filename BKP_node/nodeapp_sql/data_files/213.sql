213

Tue Oct 12 2021 10:53:54 GMT+0100 (GMT+01:00)

 SQL SELECT TOP Equivalent in oracal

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

