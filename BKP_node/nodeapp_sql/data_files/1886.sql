1886

Tue Oct 12 2021 10:56:46 GMT+0100 (GMT+01:00)

 multiple replace value mssql

select
  replace(
    replace(replace(col, '$', ''), '&pound;', ''),
    'n/a',
    ''
  )

