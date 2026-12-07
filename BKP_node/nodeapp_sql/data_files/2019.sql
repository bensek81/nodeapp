2019

Tue Oct 12 2021 10:57:00 GMT+0100 (GMT+01:00)

 mysql count grouped rows

SELECT
  DISTINCT my_field,
  COUNT(*)
FROM
  my_table
GROUP BY
  my_field;
-- Count of grouped rows: SELECT COUNT(*) FROM (   SELECT DISTINCT my_field FROM my_table );

