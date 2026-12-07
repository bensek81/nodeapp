327

Tue Oct 12 2021 10:54:07 GMT+0100 (GMT+01:00)

 allsource oracle

select
  *
from
  all_source
where
  lower(text) like lower('%Some source%');

