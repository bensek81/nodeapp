1996

Tue Oct 12 2021 10:56:58 GMT+0100 (GMT+01:00)

 mysql column start with string

SELECT
  col1,
  col2
FROM
  table_name
WHERE
  col_name LIKE CONCAT(value, '%')

