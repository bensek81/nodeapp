3183

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres list all stored procedures query

select
  n.nspname as schema,
  p.proname as procedure
from
  pg_proc p
  join pg_namespace n on p.pronamespace = n.oid
where
  n.nspname not in ('pg_catalog', 'information_schema')
  and p.prokind = 'p'

