3261

Tue Oct 12 2021 10:59:08 GMT+0100 (GMT+01:00)

 postgresql format date dd/mm/yyyy

select
  to_char(date_col, 'DD/MM/YYYY')
from
  table;

