3275

Tue Oct 12 2021 10:59:09 GMT+0100 (GMT+01:00)

 postgresql how to show table names

SELECT
  table_name
FROM
  information_schema.tables
WHERE
  table_schema = 'public'
  AND table_type = 'BASE TABLE';

