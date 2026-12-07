1074

Tue Oct 12 2021 10:55:24 GMT+0100 (GMT+01:00)

 get all db sizes in mysql server

SELECT
  table_schema "DB Name",
  ROUND(SUM(data_length + index_length) / 1024 / 1024, 1) "DB Size in MB"
FROM
  information_schema.tables
GROUP BY
  table_schema;

