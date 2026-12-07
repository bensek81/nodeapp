4466

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 t-sql delete view if exists

if exists(
  select
    1
  from
    sys.views
  where
    name = 'tst'
    and type = 'v'
) drop view tst;
go create view tst as
select
  *
from
  test

