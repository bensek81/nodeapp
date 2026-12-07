1821

Tue Oct 12 2021 10:56:40 GMT+0100 (GMT+01:00)

 median mysql

SELECT
  x.val
from
  data x,
  data y
GROUP BY
  x.val
HAVING
  SUM(SIGN(1 - SIGN(y.val - x.val))) = (COUNT(*) + 1) / 2

