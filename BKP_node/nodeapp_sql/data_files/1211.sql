1211

Tue Oct 12 2021 10:55:37 GMT+0100 (GMT+01:00)

 how to add where command in update comand with joins

UPDATE
  A
SET
  foo = B.bar
FROM
  TableA A
  JOIN TableB B ON A.col1 = B.colx
WHERE
...

