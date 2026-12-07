661

Tue Oct 12 2021 10:54:41 GMT+0100 (GMT+01:00)

 create duplicate table postgres

create table dupe_users as (
  select
    *
  from
    users
);
-- The `with no data` here means structure only, no actual rows create table dupe_users as (select * from users) with no data;

