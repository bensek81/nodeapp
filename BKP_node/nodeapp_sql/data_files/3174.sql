3174

Tue Oct 12 2021 10:58:57 GMT+0100 (GMT+01:00)

 postgres in operator with comma separated values

select
  *
from
  DUALS
where
  num in (
    select
      unnest (string_to_array('1,2', ','):: integer [ ])
  )

