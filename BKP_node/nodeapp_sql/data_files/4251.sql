4251

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server select furst day of current year

SELECT
  DATEADD(yy, DATEDIFF(yy, 0, GETDATE()), 0)

