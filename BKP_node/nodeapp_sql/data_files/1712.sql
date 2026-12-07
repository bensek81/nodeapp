1712

Tue Oct 12 2021 10:56:29 GMT+0100 (GMT+01:00)

 join to find results not in another table

SELECT
  t1.name
FROM
  table1 t1
  LEFT JOIN table2 t2 ON t2.name = t1.name
WHERE
  t2.name IS NULL

