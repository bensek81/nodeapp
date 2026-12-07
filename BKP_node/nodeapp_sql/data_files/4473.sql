4473

Tue Oct 12 2021 11:01:12 GMT+0100 (GMT+01:00)

 t-sql select min from two values

SELECT
  PaidForPast = (
    SELECT
      MIN(x)
    FROM
      (
        VALUES
          (PaidThisMonth),
          (OwedPast)
      ) AS value(x)
  )

