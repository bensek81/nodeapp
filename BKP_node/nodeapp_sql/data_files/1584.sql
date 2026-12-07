1584

Tue Oct 12 2021 10:56:17 GMT+0100 (GMT+01:00)

 import excel to sql

You can also use OPENROWSET to import excel file in sql server.SELECT * INTO Your_Table
FROM
  OPENROWSET(
    'Microsoft.ACE.OLEDB.12.0',
    'Excel 12.0;Database=C:\temp\MySpreadsheet.xlsx',
    'SELECT * FROM [Data$]'
  )

