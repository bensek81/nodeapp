2903

Tue Oct 12 2021 10:58:30 GMT+0100 (GMT+01:00)

 oracle search in date columns

select
  *
from
  table
where
  es_date = TO_DATE('27-APR-12', 'dd-MON-yy')

