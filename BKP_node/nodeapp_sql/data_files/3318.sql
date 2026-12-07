3318

Tue Oct 12 2021 10:59:14 GMT+0100 (GMT+01:00)

 postgresql select all column names

SELECT
  *
FROM
  information_schema.columns
WHERE
  table_schema = 'your_schema'
  AND table_name = 'your_table';
SELECT
  column_names
FROM
  information_schema.columns
WHERE
  table_schema = 'your_schema'
  AND table_name = 'your_table';
-- just for column names

