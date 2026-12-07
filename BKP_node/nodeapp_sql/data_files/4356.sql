4356

Tue Oct 12 2021 11:00:59 GMT+0100 (GMT+01:00)

 sql where part of string match

select
  *
from
  docs
where
  DOC_NAME like '%virus%spyware%' -- OR select * from docs where DOC_NAME like '%virus%' or DOC_NAME like '%spyware%'

