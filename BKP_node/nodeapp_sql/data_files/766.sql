766

Tue Oct 12 2021 10:54:52 GMT+0100 (GMT+01:00)

 date 3 months from today sql

SELECT
  *
FROM
  MyTable
WHERE
  MyDate < DATEADD(month, -2, GETDATE())

