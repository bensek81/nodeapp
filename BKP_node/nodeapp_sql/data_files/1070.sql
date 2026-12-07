1070

Tue Oct 12 2021 10:55:23 GMT+0100 (GMT+01:00)

 generate random data postgresql

insert into
  towns (code, article, name, department)
select
  left(md5(i:: text), 10),
  md5(random():: text),
  md5(random():: text),
  left(md5(random():: text), 4)
from
  generate_series(1, 1000000) s(i)

