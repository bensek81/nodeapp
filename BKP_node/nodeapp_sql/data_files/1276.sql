1276

Tue Oct 12 2021 10:55:44 GMT+0100 (GMT+01:00)

 how to count null values in sql

SELECT
  COUNT(1)
FROM
  my_table
WHERE
  my_column IS NULL;

