1015

Tue Oct 12 2021 10:55:17 GMT+0100 (GMT+01:00)

 find largest table in mysql database

SELECT
  table_schema as "Database",
  table_name AS "Table",
  ROUND(((data_length + index_length) / 1024 / 1024), 2) AS "Size (MB)"
FROM
  information_schema.TABLES
WHERE
  (data_length + index_length) > 1000000
ORDER BY
  table_schema,
  (data_length + index_length) DESC

