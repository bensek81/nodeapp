3896

Tue Oct 12 2021 11:00:12 GMT+0100 (GMT+01:00)

 sql drop view if exists

DROP VIEW IF EXISTS yourview;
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

