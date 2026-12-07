4253

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server select rows by distinct column

SELECT
  a.*
FROM
  emails a
  INNER JOIN (
    SELECT
      email,
      MIN(id) as id
    FROM
      emails
    GROUP BY
      email
  ) AS b ON a.email = b.email
  AND a.id = b.id;

