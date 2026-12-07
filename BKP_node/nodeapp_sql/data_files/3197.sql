3197

Tue Oct 12 2021 10:59:00 GMT+0100 (GMT+01:00)

 postgres select from last 3 months

CURRENT_DATE - INTERVAL '6 months'
SELECT
  *
from
  table
where
  date > CURRENT_DATE - INTERVAL '3 months'

