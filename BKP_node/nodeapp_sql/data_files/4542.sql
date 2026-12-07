4542

Tue Oct 12 2021 11:01:19 GMT+0100 (GMT+01:00)

 tsql replace value in json

UPDATE
  MyTable
set
  MyValue = REPLACE(value, 'OldValue', 'NewValue')
WHERE
  MyValue LIKE '%OldValue%'

