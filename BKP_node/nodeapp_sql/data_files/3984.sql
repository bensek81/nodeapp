3984

Tue Oct 12 2021 11:00:21 GMT+0100 (GMT+01:00)

 sql left join multiple tables with conditions

SELECT
  TableA.*,
  TableB.*,
  TableC.*,
  TableD.*
FROM
  TableA
  JOIN TableB ON TableB.aID = TableA.aID
  JOIN TableC ON TableC.cID = TableB.cID
  JOIN TableD ON TableD.dID = TableA.dID
WHERE
  DATE(TableC.date) = date(now()) -- LEFT OUTER JOIN is equivalent to LEFT JOIN -- b.VALUE1 is null when ID not in table2 (idem for c.VALUE1 in table3) SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    LEFT OUTER JOIN table2 b ON a.ID = b.ID   LEFT OUTER JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000;  -- &dArr; Test it &dArr; (Fiddle source link)

