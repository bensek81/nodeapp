4584

Tue Oct 12 2021 11:01:23 GMT+0100 (GMT+01:00)

 update left join mysql

UPDATE
  t1
  LEFT JOIN t2 ON t2.id = t1.id
SET
  t1.col1 = newvalue
WHERE
  t2.id IS NULL

