4590

Tue Oct 12 2021 11:01:23 GMT+0100 (GMT+01:00)

 update query for multiple columns

-- Oracle UPDATE table2 t2 SET (VALUE1, VALUE2) =      (SELECT COL1 AS VALUE1, COL1 AS VALUE2 FROM table1 t1 WHERE t1.ID = t2.ID); -- SQL Server UPDATE table2 t2 SET     t2.VALUE1 = t1.COL1,     t2.VALUE2 = t1.COL2 FROM table1 t1 INNER JOIN t2 ON t1.ID = t2.ID; -- MySQL UPDATE table2 t2 INNER JOIN table1 t1 USING (ID) SET T2.VALUE1 = t1.COL1, t2.VALUE2 = t1.COL2;
UPDATE
  table - name
SET
  column - name = value,
  column - name = value
WHERE
  condition = value
UPDATE
  Person.Person
Set
  FirstName = 'Kenneth',
  LastName = 'Smith'
WHERE
  BusinessEntityID = 1

