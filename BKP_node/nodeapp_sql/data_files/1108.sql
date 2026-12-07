1108

Tue Oct 12 2021 10:55:27 GMT+0100 (GMT+01:00)

 get last record in sql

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
Select
  Distinct names.xyz
From
  nameList names
  LEFT JOIN nameList idNum ON idNum.xyz > names.xyz
  AND idNum.xyz IS NOT NULL
WHERE
  idNum.xyz IS NULL

