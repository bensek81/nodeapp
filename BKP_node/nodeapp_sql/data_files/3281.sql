3281

Tue Oct 12 2021 10:59:10 GMT+0100 (GMT+01:00)

 postgresql insert select

insert into
  items_ver(item_id, item_group, name)
select
  *
from
  items
where
  item_id = 2;
insert into
  TABLENAMEA (A, B, C, D)
select
  A,
  B,
  C,
  D
from
  TABLENAMEB

