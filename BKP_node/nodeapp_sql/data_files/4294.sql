4294

Tue Oct 12 2021 11:00:52 GMT+0100 (GMT+01:00)

 sql sum and other fields

SELECT
  sum(a) as car,
  b,
  c
FROM
  toys
GROUP BY
  b,
  c

