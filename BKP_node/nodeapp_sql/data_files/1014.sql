1014

Tue Oct 12 2021 10:55:17 GMT+0100 (GMT+01:00)

 find how many table doesn't contain column in mysql

select
  t.*
from
  INFORMATION_SCHEMA.TABLES as t
  left join INFORMATION_SCHEMA.COLUMNS as c on c.TABLE_NAME = t.TABLE_NAME
  and c.TABLE_SCHEMA = t.TABLE_SCHEMA
  and c.COLUMN_NAME = 'unique'
where
  c.COLUMN_NAME is null
  and t.TABLE_SCHEMA = 'database'

