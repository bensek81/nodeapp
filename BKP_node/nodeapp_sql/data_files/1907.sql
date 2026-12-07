1907

Tue Oct 12 2021 10:56:49 GMT+0100 (GMT+01:00)

 mysql UPDate with enner join

UPDATE
  T1,
  T2,
  [
  INNER JOIN |
  LEFT JOIN ] T1 ON T1.C1 = T2.C1
SET
  T1.C2 = T2.C2,
  T2.C3 = expr
WHERE
  condition

