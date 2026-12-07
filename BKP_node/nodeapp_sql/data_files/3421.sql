3421

Tue Oct 12 2021 10:59:24 GMT+0100 (GMT+01:00)

 query to remove duplicate records in postgresql server

DELETE FROM
  basket a USING basket b
WHERE
  a.id < b.id
  AND a.fruit = b.fruit;

