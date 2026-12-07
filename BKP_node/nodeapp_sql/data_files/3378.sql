3378

Tue Oct 12 2021 10:59:20 GMT+0100 (GMT+01:00)

 psql lst trigger

select
  event_object_schema as table_schema,
  event_object_table as table_name,
  trigger_schema,
  trigger_name,
  string_agg(event_manipulation, ',') as event,
  action_timing as activation,
  action_condition as condition,
  action_statement as definition
from
  information_schema.triggers
group by
  1,
  2,
  3,
  4,
  6,
  7,
  8
order by
  table_schema,
  table_name;
Code has been copied

