4190

Tue Oct 12 2021 11:00:42 GMT+0100 (GMT+01:00)

 sql server current date minus 5 years

SELECT
  GETDATE() 'Today',
  DATEADD(day, -2, GETDATE()) 'Today - 2 Days'
SELECT
  GETDATE() 'Today',
  DATEADD(dd, -2, GETDATE()) 'Today - 2 Days'
SELECT
  GETDATE() 'Today',
  DATEADD(d, -2, GETDATE()) 'Today - 2 Days'

