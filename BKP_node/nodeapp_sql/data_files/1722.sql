1722

Tue Oct 12 2021 10:56:30 GMT+0100 (GMT+01:00)

 key validation sql

SELECT
  constraint_name,
  table_name,
  column_name
FROM
  information_schema.key_column_usage
WHERE
  table_name = ' ';

