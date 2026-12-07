1834

Tue Oct 12 2021 10:56:41 GMT+0100 (GMT+01:00)

 minus equivalent in my sql

select
  column_name
from
  table1
where
  some_column not in (
    select
      column_name
    from
      table2
  )

