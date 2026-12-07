4198

Tue Oct 12 2021 11:00:42 GMT+0100 (GMT+01:00)

 sql server delete top 1000

;
WITH CTE AS (
  SELECT
    TOP 1000 *
  FROM
    [ table ]
  ORDER BY
    column
)
DELETE FROM
  CTE

