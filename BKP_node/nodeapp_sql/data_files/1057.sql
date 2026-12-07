1057

Tue Oct 12 2021 10:55:22 GMT+0100 (GMT+01:00)

 full outer join in mariadb mysql

SELECT
  *
FROM
  t1
  LEFT JOIN t2 ON t1.id = t2.id
UNION
SELECT
  *
FROM
  t1
  RIGHT JOIN t2 ON t1.id = t2.id

