1646

Tue Oct 12 2021 10:56:23 GMT+0100 (GMT+01:00)

 insert pg result of select

insert into
  items_ver (item_id, name, item_group)
select
  item_id,
  name,
  item_group
from
  items
where
  item_id = 2;

