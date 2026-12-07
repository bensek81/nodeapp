4282

Tue Oct 12 2021 11:00:51 GMT+0100 (GMT+01:00)

 sql sort ages

SELECT
  q.*
FROM
  (
    SELECT
      TOP 3 *
    FROM
      table
    ORDER BY
      id DESC
  ) q
ORDER BY
  q.id ASC

