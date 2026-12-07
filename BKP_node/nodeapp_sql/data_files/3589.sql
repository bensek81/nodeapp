3589

Tue Oct 12 2021 10:59:40 GMT+0100 (GMT+01:00)

 select into temp table

SELECT
  t.col1,
  t.col2...INTO # temp
FROM
  table1 AS t
SELECT
  * INTO # temp
FROM
  (
    SELECT
      col1,
      col2
    FROM
      table1
  ) AS x

