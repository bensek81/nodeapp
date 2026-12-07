2174

Tue Oct 12 2021 10:57:17 GMT+0100 (GMT+01:00)

 mysql get max value and id

SELECT
  a.id,
  a.rev,
  a.contents
FROM
  YourTable a
  INNER JOIN (
    SELECT
      id,
      MAX(rev) rev
    FROM
      YourTable
    GROUP BY
      id
  ) b ON a.id = b.id
  AND a.rev = b.rev

