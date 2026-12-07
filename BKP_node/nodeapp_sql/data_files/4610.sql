4610

Tue Oct 12 2021 11:01:25 GMT+0100 (GMT+01:00)

 update with join sql server

UPDATE
  t1
SET
  t1.c1 = t2.c2,
  t1.c2 = expression,
...FROM t1 [ INNER | LEFT ]
  JOIN t2 ON join_predicate
WHERE
  where_predicate;
UPDATE
  A
SET
  foo = B.bar
FROM
  TableA A
  JOIN TableB B ON A.col1 = B.colx
WHERE
...UPDATE t1
SET
  t1.c1 = t2.c2,
  t1.c2 = expression,
...FROM t1 [ INNER | LEFT ]
  JOIN t2 ON join_predicate
WHERE
  where_predicate;
UPDATE
  first_table ft
  JOIN second_table st ON st.some_id = ft.some_id
  JOIN third_table tt ON tt.some_id = st.some_id.....SET ft.some_column = some_value
WHERE
  ft.some_column = 123456
  AND st.some_column = 123456
UPDATE
  D
SET
  D.Name = 'Computer Science and Engineering'
FROM
  Department D
  INNER JOIN Student S ON D.Id = S.DepartmentId

