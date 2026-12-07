1189

Tue Oct 12 2021 10:55:35 GMT+0100 (GMT+01:00)

 how much every mysql database record takes from diskspace

SELECT
  table_schema as 'Database Name',
  sum(data_length + index_length) as 'Size-Bytes',
  round((sum(data_length + index_length) / 1024 / 1024), 4) as 'Size-MB'
FROM
  information_schema.TABLES
GROUP BY
  table_schema

