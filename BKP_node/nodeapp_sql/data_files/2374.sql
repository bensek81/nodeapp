2374

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select last 10 rows

SELECT
  fields
FROM
  table
ORDER BY
  id DESC
LIMIT
  1;
SELECT
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1
    LIMIT
      1
  ) AS first,
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1 DESC
    LIMIT
      1
  ) AS last;
SELECT
  *
FROM
  tableName
ORDER BY
  col1 DESC
LIMIT
  10;

