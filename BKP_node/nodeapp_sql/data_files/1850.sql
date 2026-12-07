1850

Tue Oct 12 2021 10:56:43 GMT+0100 (GMT+01:00)

 monthname sql

SELECT
  DATENAME(mm, GETDATE()) [ Month Name ]
SELECT
  GETDATE() 'Today',
  FORMAT(GETDATE(), 'MMMM') 'Month Name'

