1709

Tue Oct 12 2021 10:56:29 GMT+0100 (GMT+01:00)

 join multiple tables in sql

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
  DATE(TableC.date) = date(now())
SELECT
  Books_Namn,
  Author_Namn,
  Author_Age,
  Store_Namn
FROM
  books
  JOIN Author ON Author_Id = Author_Author_Id
  JOIN Books_has_Store ON Books_Books_Id = Books_Id
  JOIN Store ON Store_Id = Store_Store_Id;
SELECT
  column - names
FROM
  table - name1
  JOIN table - name2 ON column - name1 = column - name2
WHERE
  condition
SELECT
  t1.ks,
  t1.[ # Tasks ],
  COALESCE(t2.[ # Late ], 0) AS [ # Late ]
FROM
  (
    SELECT
      ks,
      COUNT(*) AS '# Tasks'
    FROM
      Table
    GROUP BY
      ks
  ) t1
  LEFT JOIN (
    SELECT
      ks,
      COUNT(*) AS '# Late'
    FROM
      Table
    WHERE
      Age > Palt
    GROUP BY
      ks
  ) t2 ON (t1.ks = t2.ks);

