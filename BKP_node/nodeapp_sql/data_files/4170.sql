4170

Tue Oct 12 2021 11:00:40 GMT+0100 (GMT+01:00)

 sql server beginning of month

SELECT
  DATEADD(month, DATEDIFF(month, 0, @ mydate), 0) AS StartOfMonth

