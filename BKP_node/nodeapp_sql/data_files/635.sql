635

Tue Oct 12 2021 10:54:38 GMT+0100 (GMT+01:00)

 count with where

select
  count(
    case
      Position
      when 'Manager' then 1
      else null
    end
  )
from
...select sum(
    case
      Position
      when 'Manager' then 1
      else 0
    end
  )
from
...select count(
    case
      Position
      when 'Manager' then 1
      else null
    end
  )
from
...

