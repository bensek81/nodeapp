2252

Tue Oct 12 2021 10:57:24 GMT+0100 (GMT+01:00)

 mysql list bigger table

SELECT
  table_schema AS ` Database `,
  table_name AS ` Table `,
  round(((data_length + index_length) / 1024 / 1024), 2) ` Size in MB `
FROM
  information_schema.TABLES
ORDER BY
  (data_length + index_length) DESC;

