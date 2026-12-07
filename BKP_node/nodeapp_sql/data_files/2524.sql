2524

Tue Oct 12 2021 10:57:51 GMT+0100 (GMT+01:00)

 mysql where derived column

# you can use
having
  on derived columns.SELECT a,
  b,
  c,
  (a * b + c) AS d,
  n
FROM
  table
HAVING
  d > n
ORDER by
  d

