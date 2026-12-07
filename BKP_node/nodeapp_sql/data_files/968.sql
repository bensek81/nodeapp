968

Tue Oct 12 2021 10:55:12 GMT+0100 (GMT+01:00)

 entities query in

int [ ] ids = { 1,
2,
3,
4,
5 };
var query =
from
  item in db.myTable
where
  ids.Contains(item.ID)
select
  item;

