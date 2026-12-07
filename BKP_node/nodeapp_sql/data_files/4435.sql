4435

Tue Oct 12 2021 11:01:08 GMT+0100 (GMT+01:00)

 store select query result in variable sql server

DECLARE @ result1 TABLE (a INT, b INT, c INT)
INSERT INTO
  @ result1
SELECT
  a,
  b,
  c
FROM
  table1
SELECT
  a AS val
FROM
  @ result1
UNION
SELECT
  b AS val
FROM
  @ result1
UNION
SELECT
  c AS val
FROM
  @ result1

