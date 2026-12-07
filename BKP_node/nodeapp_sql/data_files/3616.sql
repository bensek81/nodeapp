3616

Tue Oct 12 2021 10:59:43 GMT+0100 (GMT+01:00)

 select true if exists on another table or false sqlserver

select
  A.name,
  CASE
    WHEN B.name IS NOT NULL THEN 1
    ELSE 0
  END
from
  table1 A
  left join table2 B on A.name = B.name

