3925

Tue Oct 12 2021 11:00:15 GMT+0100 (GMT+01:00)

 sql get month name

SELECT
  DATENAME(mm, GETDATE()) [ Month Name ]
SELECT
  GETDATE() 'Today',
  FORMAT(GETDATE(), 'MMMM') 'Month Name'

