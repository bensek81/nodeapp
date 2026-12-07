2902

Tue Oct 12 2021 10:58:30 GMT+0100 (GMT+01:00)

 oracle search columns in schema

select
  t.owner as schema_name,
  t.table_name,
  col.column_name
from
  sys.all_tab_columns col
  inner join sys.all_tables t on col.owner = t.owner
  and col.table_name = t.table_name
where
  col.column_name = ''
  and col.owner not in ('')
order by
  col.owner,
  col.table_name;

