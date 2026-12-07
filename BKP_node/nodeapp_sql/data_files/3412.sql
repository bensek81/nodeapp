3412

Tue Oct 12 2021 10:59:23 GMT+0100 (GMT+01:00)

 query saurce oracle

select
  *
from
  all_source
where
  lower(text) like lower('%Some source%');

