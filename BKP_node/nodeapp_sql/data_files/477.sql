477

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change date format in oracle query

select
  to_char(date_column, 'YYYY-MM-DD')
from
  table;

