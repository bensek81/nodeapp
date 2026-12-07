577

Tue Oct 12 2021 10:54:32 GMT+0100 (GMT+01:00)

 consecutive numbers sql

SELECT
  DISTINCT l1.Num AS ConsecutiveNums FROMLogs AS l1,
  Logs AS l2,
  Logs AS l3WHERE l1.Num = l2.Num
  AND l2.Num = l3.Num ANDl1.Id = l2.Id - 1
  AND l2.Id = l3.Id - 1;

