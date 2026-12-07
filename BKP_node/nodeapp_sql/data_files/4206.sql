4206

Tue Oct 12 2021 11:00:43 GMT+0100 (GMT+01:00)

 sql server find table name

select
  *
from
  sys.tables
where
  name like '%tablename%'

