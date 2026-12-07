3291

Tue Oct 12 2021 10:59:11 GMT+0100 (GMT+01:00)

 postgresql list columns

SELECT
  *
FROM
  information_schema.columns
WHERE
  table_schema = 'your_schema'
  AND table_name = 'your_table';

