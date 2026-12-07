603

Tue Oct 12 2021 10:54:35 GMT+0100 (GMT+01:00)

 copy column from one table to another without column duplicate postgres

/ / Postgres Database Query
insert into
  table1(column1, column2)
select
  c1,
  c2
from
  table2 a
where
  not exists (
    select
      0
    from
      table1 b
    where
      b.id = a.id
  )

