2078

Tue Oct 12 2021 10:57:07 GMT+0100 (GMT+01:00)

 mysql delete duplicate rows except one

DELETE FROM
  NAMES
WHERE
  id NOT IN (
    SELECT
      *
    FROM
      (
        SELECT
          MIN(n.id)
        FROM
          NAMES n
        GROUP BY
          n.name
      ) x
  )

