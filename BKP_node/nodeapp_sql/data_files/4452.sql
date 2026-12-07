4452

Tue Oct 12 2021 11:01:10 GMT+0100 (GMT+01:00)

 sum of multiple columns in postgres

SELECT
  Val1,
  Val2,
  Val3,
  sum(Val1 + Val2 + Val3) as 'Total'
FROM
  Emp

