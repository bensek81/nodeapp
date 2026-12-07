3207

Tue Oct 12 2021 10:59:01 GMT+0100 (GMT+01:00)

 postgres update column with value from another table

UPDATE
  t1
set
  "Column" = t2.column
from
  t2
where
  t2.id = t1."Id";

