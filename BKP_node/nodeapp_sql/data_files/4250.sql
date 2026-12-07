4250

Tue Oct 12 2021 11:00:47 GMT+0100 (GMT+01:00)

 sql server select first day of previous year

SELECT
  DATEFROMPARTS (DATEPART(yyyy, GETDATE()) - 1, 1, 1)
SELECT
  DATEADD(yy, DATEDIFF(yy, 0, GETDATE()), 0)

