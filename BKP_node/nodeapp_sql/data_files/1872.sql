1872

Tue Oct 12 2021 10:56:45 GMT+0100 (GMT+01:00)

 mssql last day of month

SELECT
  DATEADD(
    month,
    ((YEAR(getdate()) - 1900) * 12) + MONTH(getdate()),
    -1
  )

