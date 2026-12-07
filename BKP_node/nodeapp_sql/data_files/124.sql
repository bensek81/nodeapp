124

Tue Oct 12 2021 10:53:45 GMT+0100 (GMT+01:00)

 How to select the nth row in a SQL database table?

SELECT
  *
FROM
  (
    SELECT
      ROW_NUMBER() OVER (
        ORDER BY
          key ASC
      ) AS rownumber,
      columns
    FROM
      tablename
  ) AS foo
WHERE
  rownumber <= n

