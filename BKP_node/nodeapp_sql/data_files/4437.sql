4437

Tue Oct 12 2021 11:01:08 GMT+0100 (GMT+01:00)

 storing timezones in postgres

SET
  TIME ZONE 'Europe/Moscow';
select
  name
from
  pg_timezone_names
where
  name not like 'posix%'
  and name not ilike 'system%'
order by
  name;

