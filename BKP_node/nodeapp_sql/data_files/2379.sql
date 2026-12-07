2379

Tue Oct 12 2021 10:57:37 GMT+0100 (GMT+01:00)

 mysql select random rows large table

SELECT
  name
FROM
  random AS r1
  JOIN (
    SELECT
      (
        RAND() * (
          SELECT
            MAX(id)
          FROM
            random
        )
      ) AS id
  ) AS r2
WHERE
  r1.id >= r2.id
ORDER BY
  r1.id ASC
LIMIT
  1;

