1094

Tue Oct 12 2021 10:55:25 GMT+0100 (GMT+01:00)

 get day in sql

SELECT
  DATEPART(m, GETDATE()) as theMonth -- returns 11 SELECT DATEPART(d, GETDATE()) as theDay   -- returns 20 SELECT DATEPART(yy, GETDATE()) as theYear   -- returns 2013
  extract(
    dow
    from
      payment_date
  )

