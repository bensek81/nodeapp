3754

Tue Oct 12 2021 10:59:57 GMT+0100 (GMT+01:00)

 sql beginning of previous month

SELECT
  DATEADD(d, 1, EOMONTH(GETDATE(), -2))

