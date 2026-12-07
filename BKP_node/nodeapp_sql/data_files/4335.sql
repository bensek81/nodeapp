4335

Tue Oct 12 2021 11:00:56 GMT+0100 (GMT+01:00)

 sql upsert

update
  table1
set
  name = 'val2',
  itemname = 'val3',
  itemcatName = 'val4',
  itemQty = 'val5'
where
  id = 'val1' if @ @ ROWCOUNT = 0
insert into
  table1(id, name, itemname, itemcatName, itemQty)
values
('val1', 'val2', 'val3', 'val4', 'val5')

