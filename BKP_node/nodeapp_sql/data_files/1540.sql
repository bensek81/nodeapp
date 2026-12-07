1540

Tue Oct 12 2021 10:56:12 GMT+0100 (GMT+01:00)

 how to use group concat in sql server

SELECT
  STRING_AGG(column_name, ',') AS Result
FROM
  table_name

