2218

Tue Oct 12 2021 10:57:21 GMT+0100 (GMT+01:00)

 mysql insert generate serie

WITH RECURSIVE sequence AS (
  SELECT
    1 AS level
  UNION ALL
  SELECT
    level + 1 AS value
  FROM
    sequence
  WHERE
    sequence.level < 10
)
SELECT
  level
FROM
  sequence;
SELECT
  @ curRow: = @ curRow + 1 AS row_number
FROM
  sometable
  JOIN (
    SELECT
      @ curRow: = 0
  ) r
WHERE
  @ curRow < 100;

