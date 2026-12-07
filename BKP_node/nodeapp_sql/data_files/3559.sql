3559

Tue Oct 12 2021 10:59:37 GMT+0100 (GMT+01:00)

 select * where id = 1,2,3

SELECT
  *
FROM
  Table
WHERE
  id IN (1, 2, 3, 4, 5)
  AND ColB = (
    SELECT
      ColB
    FROM
      Table
    WHERE
      id IN (1, 2, 3, 4, 5)
    ORDER BY
      FIELD(id, 1, 2, 3, 4, 5)
    LIMIT
      1
  )

