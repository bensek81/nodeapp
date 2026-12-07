221

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL check if record exist

SELECT
  column_name(s)
FROM
  table_name
WHERE
  EXISTS (
    SELECT
      column_name
    FROM
      table_name
    WHERE
      condition
  );

