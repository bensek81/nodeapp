2490

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update field from one table to another

UPDATE
  t1
SET
  t1.COL1 = t2.COL1,
  t1.COL2 = t2.COL2
FROM
  MY_TABLE AS t1
  INNER JOIN MY_OTHER_TABLE AS t2 ON t1.COLID = t2.ID
WHERE
  t1.COL3 = 'OK';
UPDATE
  tableB
  INNER JOIN tableA ON tableB.name = tableA.name
SET
  tableB.value = IF(tableA.value > 0, tableA.value, tableB.value)
WHERE
  tableA.name = 'Joe'
UPDATE
  MY_TABLE AS t1
  INNER JOIN MY_OTHER_TABLE AS t2 ON t1.COLID = t2.COLID
SET
  t1.COL1 = t2.COL1,
  t1.COL2 = t2.COL2
WHERE
  t1.COL3 = 'OK';

