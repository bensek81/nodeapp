2005

Tue Oct 12 2021 10:56:59 GMT+0100 (GMT+01:00)

 mysql concat and use as where column

select
  *
from
  table
where
  concat_ws(' ', first_name, last_name) like '%$search_term%';

