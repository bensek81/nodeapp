4402

Tue Oct 12 2021 11:01:04 GMT+0100 (GMT+01:00)

 sqlite update from another table

UPDATE
  t1
SET
  t1.COL1 = t2.COL1,
  t1.COL2 = t2.COL2
FROM
  MY_TABLE AS t1
  JOIN MY_OTHER_TABLE AS t2 ON t1.COLID = t2.ID
WHERE
  t1.COL3 = 'OK';

