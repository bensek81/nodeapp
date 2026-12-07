2497

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update table from another table

UPDATE
  tableB
  INNER JOIN tableA ON tableB.name = tableA.name
SET
  tableB.value = IF(tableA.value > 0, tableA.value, tableB.value)
WHERE
  tableA.name = 'Joe'

