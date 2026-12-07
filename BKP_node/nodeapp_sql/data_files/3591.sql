3591

Tue Oct 12 2021 10:59:41 GMT+0100 (GMT+01:00)

 select last row in sql

mysql >
select
  *
from
  getLastRecord
ORDER BY
  id DESC
LIMIT
  1;
SELECT
  TOP 1 *
FROM
  Table
ORDER BY
  ID DESC
SELECT
  *
FROM
  TableName
WHERE
  id = (
    SELECT
      max(id)
    FROM
      TableName
  );
SELECT
  *
FROM
  TableName
WHERE
  id = (
    SELECT
      max(id)
    FROM
      TableName
  );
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

