4539

Tue Oct 12 2021 11:01:18 GMT+0100 (GMT+01:00)

 tsql pad left

declare @ T table(id int)
insert into
  @ T
values
  (1),
  (2),
  (12),
  (123),
  (1234)
select
  right('0000' + convert(varchar(4), id), 4)
from
  @ T

