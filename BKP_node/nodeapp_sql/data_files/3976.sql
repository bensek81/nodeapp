3976

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql join one to many

SELECT
  *
FROM
  Parent P
  INNER JOIN Child C ON C.ParentId = P.ParentId
SELECT
  P.Name,
  P.Address,
  SUM(C.Amount)
FROM
  Parent P
  INNER JOIN Child C ON C.ParentId = P.ParentId
GROUP BY
  P.Name,
  P.Address

