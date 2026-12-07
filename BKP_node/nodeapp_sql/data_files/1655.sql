1655

Tue Oct 12 2021 10:56:24 GMT+0100 (GMT+01:00)

 insert value to new table by joining 2 different tables

INSERT INTO
  table (col1, col2, col3, col4)
SELECT
  p.col1,
  p.col2,
  c.col3,
  c.col4
FROM
  table1 p
  INNER JOIN table2 c ON c.Id = p.Id

