442

Tue Oct 12 2021 10:54:19 GMT+0100 (GMT+01:00)

 call function in query sql server

SELECT
  dbo.GetBusinessDays(a.opendate, a.closedate) as BusinessDays
FROM
  account a
WHERE
...

