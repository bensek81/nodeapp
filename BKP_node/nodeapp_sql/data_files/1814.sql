1814

Tue Oct 12 2021 10:56:39 GMT+0100 (GMT+01:00)

 mariadb select multiple rows into one column

SELECT
  GROUP_CONCAT(DISTINCT id SEPARATOR ', ') AS 'ids'
FROM
  table_name
WHERE
  column_name = 'value'

