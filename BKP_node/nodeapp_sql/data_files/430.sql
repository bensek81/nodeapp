430

Tue Oct 12 2021 10:54:18 GMT+0100 (GMT+01:00)

 bulk update record sql

update
  Table1
set
  Description = t2.Description
from
  Table1 t1
  inner join Table2 t2 on t1.DescriptionID = t2.ID

