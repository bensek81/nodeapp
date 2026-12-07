2558

Tue Oct 12 2021 10:57:54 GMT+0100 (GMT+01:00)

 name of today sql

SELECT
  GETDATE() 'Today',
  DATENAME(weekday, GETDATE()) 'Day Name'
SELECT
  GetDate() 'Today',
  DATENAME(dw, GETDATE()) 'Day Name'

