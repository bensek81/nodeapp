1165

Tue Oct 12 2021 10:55:32 GMT+0100 (GMT+01:00)

 h2 auto increment and unique

drop table test;
create table test(id bigint auto_increment, name varchar(255));
insert into
  test(name)
values
('hello');
insert into
  test(name)
values
('world');
select
  *
from
  test;

