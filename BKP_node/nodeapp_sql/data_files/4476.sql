4476

Tue Oct 12 2021 11:01:12 GMT+0100 (GMT+01:00)

 t sql check active deadlock

select
  *
from
  sys.sysprocesses
where
  blocked > 0

