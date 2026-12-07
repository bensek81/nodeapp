3835

Tue Oct 12 2021 11:00:06 GMT+0100 (GMT+01:00)

 sql cross apply vs join

SELECT
  M.ID,
  M.NAME,
  D.PERIOD,
  D.QTY
FROM
  MASTER M
  INNER JOIN (
    SELECT
      TOP 2 ID,
      PERIOD,
      QTY
    FROM
      DETAILS D
    ORDER BY
      CAST(PERIOD AS DATE) DESC
  ) D ON M.ID = D.ID

