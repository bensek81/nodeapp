4344

Tue Oct 12 2021 11:00:57 GMT+0100 (GMT+01:00)

 sql view where tables have same column name combine results

SELECT
  table1.Column1,
  table1.Column2
FROM
  table1
UNION
SELECT
  table2.Column1,
  table2.Column2
FROM
  table2

