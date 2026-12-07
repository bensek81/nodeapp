590

Tue Oct 12 2021 10:54:34 GMT+0100 (GMT+01:00)

 convert multiple columns to ROws in sql server

select
  *
from
  yourTable unpivot (
    Value for NewCol in (Value1, Value2, Value3, Value4, Value5)
  ) up

