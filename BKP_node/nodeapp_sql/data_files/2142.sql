2142

Tue Oct 12 2021 10:57:14 GMT+0100 (GMT+01:00)

 mysql find tables with name

SELECT
  table_name
FROM
  information_schema.tables
WHERE
  table_type = 'base table'
  AND table_name like '%YOUR TABLE NAME%';

