3536

Tue Oct 12 2021 10:59:35 GMT+0100 (GMT+01:00)

 search column by name mysql

select
  table_name,
  column_name
from
  information_schema.columns
where
  column_name like '%search_keyword%';
-- change search_keyword accordingly

