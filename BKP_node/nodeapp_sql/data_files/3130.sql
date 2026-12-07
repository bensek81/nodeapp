3130

Tue Oct 12 2021 10:58:53 GMT+0100 (GMT+01:00)

 postgres : ERROR: division by zero

SELECT
  1.0 / NULLIF(column_that_may_be_zero, 0)

