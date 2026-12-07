3472

Tue Oct 12 2021 10:59:29 GMT+0100 (GMT+01:00)

 replace multiple string in query sql

select
  replace(
    replace(replace(col, '$', ''), '&pound;', ''),
    'n/a',
    ''
  )

