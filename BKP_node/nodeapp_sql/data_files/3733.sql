3733

Tue Oct 12 2021 10:59:55 GMT+0100 (GMT+01:00)

 sql add year to date

/ / Returns Date time / / Takes
where
  to
add
  (as in year, month, day, etc) to / / Takes how much to
add
  / / Takes a datetime in some different formats DATEADD(year, 1, '2017/08/25')
SELECT
  GETDATE() 'Today',
  DATEADD(day, -2, GETDATE()) 'Today - 2 Days'
SELECT
  GETDATE() 'Today',
  DATEADD(dd, -2, GETDATE()) 'Today - 2 Days'
SELECT
  GETDATE() 'Today',
  DATEADD(d, -2, GETDATE()) 'Today - 2 Days'

