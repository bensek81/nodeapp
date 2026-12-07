4599

Tue Oct 12 2021 11:01:24 GMT+0100 (GMT+01:00)

 update table from another table mysql

UPDATE
  t1
  LEFT JOIN t2 ON t2.id = t1.id
SET
  t1.col1 = newvalue
WHERE
  t2.id IS NULL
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
  TableB
SET
  TableB.value = (
    SELECT
      TableA.value
    FROM
      TableA
    WHERE
      TableA.name = TableB.name
  );
UPDATE
  MY_TABLE AS t1
  INNER JOIN MY_OTHER_TABLE AS t2 ON t1.COLID = t2.COLID
SET
  t1.COL1 = t2.COL1,
  t1.COL2 = t2.COL2
WHERE
  t1.COL3 = 'OK';

