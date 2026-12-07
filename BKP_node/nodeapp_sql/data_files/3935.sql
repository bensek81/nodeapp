3935

Tue Oct 12 2021 11:00:16 GMT+0100 (GMT+01:00)

 sql group by and select all columns

select
  t1.*
from
  sch.mytable t1
  join (
    SELECT
      min(id) as id
    FROM
      sch.mytable
    GROUP BY
      key
  ) t2 on t1.id = t2.id

