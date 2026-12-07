4140

Tue Oct 12 2021 11:00:36 GMT+0100 (GMT+01:00)

 sql select rows with different values in one column

SELECT
  *
FROM
  YourTable
WHERE
  ARIDNR IN (
    SELECT
      ARIDNR
    FROM
      YourTable
    GROUP BY
      ARIDNR
    HAVING
      COUNT(*) > 1
  )

