4535

Tue Oct 12 2021 11:01:18 GMT+0100 (GMT+01:00)

 tsql get beginning of year

SELECT
  DATEADD(yy, DATEDIFF(yy, 0, GETDATE()), 0) AS StartOfYear,
  DATEADD(yy, DATEDIFF(yy, 0, GETDATE()) + 1, -1) AS EndOfYear

