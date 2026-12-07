1141

Tue Oct 12 2021 10:55:30 GMT+0100 (GMT+01:00)

 give a column name to values generated from case statement in sql

SELECT
  *,
  CASE
    WHEN a = 'test' THEN 'yes'
  END as value
FROM
  (
    SELECT
      col1 as a
    FROM
      table
  )

