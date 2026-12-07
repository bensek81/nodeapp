2383

Tue Oct 12 2021 10:57:37 GMT+0100 (GMT+01:00)

 mysql select statement after index

SELECT
  *
FROM
  table1 USE INDEX (col1_index, col2_index)
WHERE
  col1 = 1
  AND col2 = 2
  AND col3 = 3;

