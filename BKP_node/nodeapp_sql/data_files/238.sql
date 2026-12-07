238

Tue Oct 12 2021 10:53:57 GMT+0100 (GMT+01:00)

 Select last row from SQL Table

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

