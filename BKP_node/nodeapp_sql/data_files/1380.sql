1380

Tue Oct 12 2021 10:55:54 GMT+0100 (GMT+01:00)

 how to get non distinct values in sql

SELECT
  [ EmailAddress ],
  [ CustomerName ]
FROM
  [ Customers ]
WHERE
  [ EmailAddress ] IN (
    SELECT
      [ EmailAddress ]
    FROM
      [ Customers ]
    GROUP BY
      [ EmailAddress ]
    HAVING
      COUNT(*) > 1
  )

