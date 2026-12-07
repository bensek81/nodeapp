1273

Tue Oct 12 2021 10:55:43 GMT+0100 (GMT+01:00)

 how to convert number to hours and minutes in oracle sql

WITH c AS (
  SELECT
    492 AS MINUTES
  FROM
    DUAL
)
SELECT
  trim(to_char(trunc(MINUTES / 60), '09')) | | ':' | | trim(to_char(trunc(mod(abs(MINUTES), 60)), '09')) AS HHMM
FROM
  c;
-- 08:12

