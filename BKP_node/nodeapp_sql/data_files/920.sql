920

Tue Oct 12 2021 10:55:07 GMT+0100 (GMT+01:00)

 drop all triggers oracle

select
  'drop trigger ' | | trigger_name | | ';' stmt
from
  user_triggers;

