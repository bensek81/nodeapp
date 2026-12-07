2317

Tue Oct 12 2021 10:57:31 GMT+0100 (GMT+01:00)

 mysql query with sql to get the next row

SELECT
  *
FROM
  foo
WHERE
  id = (
    SELECT
      MIN(id)
    FROM
      foo
    WHERE
      id > 4
  )

