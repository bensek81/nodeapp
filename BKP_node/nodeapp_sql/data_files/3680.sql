3680

Tue Oct 12 2021 10:59:49 GMT+0100 (GMT+01:00)

 show size of all tables postgres

select
  table_name,
  pg_relation_size(quote_ident(table_name))
from
  information_schema.tables
where
  table_schema = 'public'
order by
  2

