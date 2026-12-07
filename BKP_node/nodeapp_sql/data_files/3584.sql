3584

Tue Oct 12 2021 10:59:40 GMT+0100 (GMT+01:00)

 select from one table where not on the other

SELECT
  id
FROM
  a.table
WHERE
  id NOT IN (
    SELECT
      b.id
    FROM
      b.id
  )

