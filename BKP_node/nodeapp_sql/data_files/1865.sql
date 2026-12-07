1865

Tue Oct 12 2021 10:56:44 GMT+0100 (GMT+01:00)

 mssql check if date is greater than today

WHERE
  YourDateValue >= DATEADD(MONTH, 1, GETDATE())

