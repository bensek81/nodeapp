3251

Tue Oct 12 2021 10:59:07 GMT+0100 (GMT+01:00)

 postgresql delete limit

DELETE FROM
  logtable
WHERE
  ctid IN (
    SELECT
      ctid
    FROM
      logtable
    ORDER BY
      timestamp
    LIMIT
      10
  )

