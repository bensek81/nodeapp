3148

Tue Oct 12 2021 10:58:55 GMT+0100 (GMT+01:00)

 postgres copy table from one schema to another

create table schema2.the_table (like schema1.the_table including all);
insert into
  schema2.the_table
select
  *
from
  schema1.the_table;

