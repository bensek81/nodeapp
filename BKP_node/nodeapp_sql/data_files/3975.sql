3975

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql join on wildcard

select
  *
from
  tableA a
where
  exists (
    select
      1
    from
      tableB b
    where
      a.id like '%' + b.id + '%'
  );
select
  *
from
  tableA a
  join tableB b on a.id like '%' + b.id + '%';

