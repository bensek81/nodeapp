3564

Tue Oct 12 2021 10:59:38 GMT+0100 (GMT+01:00)

 select all same column value in sql

SELECT
  RollId,
  count(*) AS c
FROM
  ` tblstudents `
GROUP BY
  RollId
HAVING
  c > 1
ORDER BY
  c DESC

